const mongoose = require('mongoose');
const Provider = require('../models/Provider');
const Lead = require('../models/Lead');
const LeadAssignment = require('../models/LeadAssignment');
const AllocationCursor = require('../models/AllocationCursor');
const AllocationRule = require('../models/AllocationRule');
const { canUseTransactions } = require('../config/db');

const ALLOCATION_RULES = {
  'service-1': {
    mandatory: ['provider-1'],
    pool: ['provider-2', 'provider-3', 'provider-4'],
    rotatingNeeded: 2,
  },
  'service-2': {
    mandatory: ['provider-5'],
    pool: ['provider-6', 'provider-7', 'provider-8'],
    rotatingNeeded: 2,
  },
  'service-3': {
    mandatory: ['provider-1', 'provider-4'],
    pool: ['provider-2', 'provider-3', 'provider-5', 'provider-6', 'provider-7', 'provider-8'],
    rotatingNeeded: 1,
  },
};

// In-process queue to serialize allocation on standalone MongoDB without transactions
let allocationMutex = Promise.resolve();

function withAllocationLock(fn) {
  const run = allocationMutex.then(fn, fn);
  allocationMutex = run.catch(() => {});
  return run;
}

async function reserveProvider(code, session) {
  return Provider.findOneAndUpdate(
    {
      code,
      isActive: true,
      $expr: { $lt: ['$leadsUsed', '$monthlyQuota'] },
    },
    { $inc: { leadsUsed: 1 } },
    { new: true, session }
  );
}

async function rollbackReservations(providers, session) {
  for (const prov of providers) {
    await Provider.updateOne({ _id: prov._id }, { $inc: { leadsUsed: -1 } }, { session });
  }
}

async function executeAllocation(lead, session) {
  const dbRule = await AllocationRule.findOne({ serviceCode: lead.serviceCode }).session(session);
  const rule = dbRule || ALLOCATION_RULES[lead.serviceCode];
  if (!rule) {
    throw new Error(`No allocation rule defined for ${lead.serviceCode}`);
  }

  const reserved = [];
  const roles = new Map();

  for (const mandatoryCode of rule.mandatory) {
    const prov = await reserveProvider(mandatoryCode, session);
    if (!prov) {
      await rollbackReservations(reserved, session);
      lead.allocationStatus = 'pending_allocation';
      lead.pendingReason = `Mandatory provider ${mandatoryCode} is inactive or has exhausted monthly quota`;
      await lead.save({ session });
      return { allocated: false, lead, assignments: [], providersByCode: new Map() };
    }
    reserved.push(prov);
    roles.set(prov.code, 'mandatory');
  }

  const cursorDoc = await AllocationCursor.findOne({ serviceCode: lead.serviceCode }).session(session);
  const startIndex = cursorDoc ? cursorDoc.nextIndex % rule.pool.length : 0;
  let lastUsedIndex = startIndex;
  let rotatingPicked = 0;

  for (let offset = 0; offset < rule.pool.length && rotatingPicked < rule.rotatingNeeded; offset++) {
    const idx = (startIndex + offset) % rule.pool.length;
    const candidateCode = rule.pool[idx];
    const prov = await reserveProvider(candidateCode, session);
    if (prov) {
      reserved.push(prov);
      roles.set(prov.code, 'rotating');
      rotatingPicked += 1;
      lastUsedIndex = idx;
    }
  }

  if (rotatingPicked < rule.rotatingNeeded || reserved.length !== 3) {
    await rollbackReservations(reserved, session);
    lead.allocationStatus = 'pending_allocation';
    lead.pendingReason = `Insufficient eligible rotating providers for ${lead.serviceName} (needed ${rule.rotatingNeeded}, found ${rotatingPicked})`;
    await lead.save({ session });
    return { allocated: false, lead, assignments: [], providersByCode: new Map() };
  }

  const nextIndex = (lastUsedIndex + 1) % rule.pool.length;
  await AllocationCursor.updateOne(
    { serviceCode: lead.serviceCode },
    { $set: { nextIndex } },
    { upsert: true, session }
  );

  const assignmentDocs = reserved.map((prov) => ({
    leadId: lead._id,
    providerId: prov._id,
    providerCode: prov.code,
    serviceCode: lead.serviceCode,
    role: roles.get(prov.code),
  }));

  const assignments = await LeadAssignment.insertMany(assignmentDocs, { session });
  lead.allocationStatus = 'allocated';
  lead.pendingReason = null;
  await lead.save({ session });

  const providersByCode = new Map(reserved.map((p) => [p.code, p]));
  return { allocated: true, lead, assignments, providersByCode };
}

async function allocateLead(leadId) {
  if (canUseTransactions()) {
    const session = await mongoose.startSession();
    try {
      let result;
      await session.withTransaction(async () => {
        const lead = await Lead.findById(leadId).session(session);
        if (!lead) throw new Error('Lead not found');
        if (lead.allocationStatus === 'allocated') {
          result = { allocated: true, lead, assignments: [], providersByCode: new Map(), alreadyAllocated: true };
          return;
        }
        result = await executeAllocation(lead, session);
      });
      return result;
    } finally {
      await session.endSession();
    }
  }

  return withAllocationLock(async () => {
    const lead = await Lead.findById(leadId);
    if (!lead) throw new Error('Lead not found');
    if (lead.allocationStatus === 'allocated') {
      return { allocated: true, lead, assignments: [], providersByCode: new Map(), alreadyAllocated: true };
    }
    return executeAllocation(lead, null);
  });
}

module.exports = { allocateLead, ALLOCATION_RULES };
