const Service = require('../models/Service');
const Provider = require('../models/Provider');
const AllocationCursor = require('../models/AllocationCursor');
const Lead = require('../models/Lead');
const LeadAssignment = require('../models/LeadAssignment');
const Payment = require('../models/Payment');
const WebhookEvent = require('../models/WebhookEvent');
const NotificationLog = require('../models/NotificationLog');
const AllocationRule = require('../models/AllocationRule');

const INITIAL_RULES = [
  { serviceCode: 'service-1', mandatory: ['provider-1'], pool: ['provider-2', 'provider-3', 'provider-4'], rotatingNeeded: 2 },
  { serviceCode: 'service-2', mandatory: ['provider-5'], pool: ['provider-6', 'provider-7', 'provider-8'], rotatingNeeded: 2 },
  { serviceCode: 'service-3', mandatory: ['provider-1', 'provider-4'], pool: ['provider-2', 'provider-3', 'provider-5', 'provider-6', 'provider-7', 'provider-8'], rotatingNeeded: 1 },
];

const INITIAL_SERVICES = [
  { code: 'service-1', name: 'Service 1', description: 'Home & Commercial Maintenance' },
  { code: 'service-2', name: 'Service 2', description: 'IT & Infrastructure Support' },
  { code: 'service-3', name: 'Service 3', description: 'Consulting & Managed Services' },
];

const INITIAL_PROVIDERS = [
  { code: 'provider-1', name: 'Provider 1', email: 'provider1@prowider.test', servicesOffered: ['service-1', 'service-3'] },
  { code: 'provider-2', name: 'Provider 2', email: 'provider2@prowider.test', servicesOffered: ['service-1', 'service-3'] },
  { code: 'provider-3', name: 'Provider 3', email: 'provider3@prowider.test', servicesOffered: ['service-1', 'service-3'] },
  { code: 'provider-4', name: 'Provider 4', email: 'provider4@prowider.test', servicesOffered: ['service-1', 'service-3'] },
  { code: 'provider-5', name: 'Provider 5', email: 'provider5@prowider.test', servicesOffered: ['service-2', 'service-3'] },
  { code: 'provider-6', name: 'Provider 6', email: 'provider6@prowider.test', servicesOffered: ['service-2', 'service-3'] },
  { code: 'provider-7', name: 'Provider 7', email: 'provider7@prowider.test', servicesOffered: ['service-2', 'service-3'] },
  { code: 'provider-8', name: 'Provider 8', email: 'provider8@prowider.test', servicesOffered: ['service-2', 'service-3'] },
];

async function seedInitialData() {
  for (const svc of INITIAL_SERVICES) {
    await Service.updateOne({ code: svc.code }, { $setOnInsert: svc }, { upsert: true });
  }

  for (const prov of INITIAL_PROVIDERS) {
    await Provider.updateOne(
      { code: prov.code },
      {
        $setOnInsert: {
          ...prov,
          monthlyQuota: 10,
          leadsUsed: 0,
          isActive: true,
          subscriptionStatus: 'active',
        },
      },
      { upsert: true }
    );
  }

  for (const svc of INITIAL_SERVICES) {
    await AllocationCursor.updateOne(
      { serviceCode: svc.code },
      { $setOnInsert: { serviceCode: svc.code, nextIndex: 0 } },
      { upsert: true }
    );
  }

  for (const rule of INITIAL_RULES) {
    await AllocationRule.updateOne(
      { serviceCode: rule.serviceCode },
      { $setOnInsert: rule },
      { upsert: true }
    );
  }

  // Ensure all unique compound indexes are built before accepting requests
  await Promise.all([
    Service.init(),
    Provider.init(),
    AllocationCursor.init(),
    AllocationRule.init(),
    Lead.init(),
    LeadAssignment.init(),
    Payment.init(),
    WebhookEvent.init(),
    NotificationLog.init(),
  ]);
}

module.exports = { seedInitialData };
