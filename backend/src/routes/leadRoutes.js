const express = require('express');
const Lead = require('../models/Lead');
const Service = require('../models/Service');
const { allocateLead } = require('../services/allocationService');
const { sendLeadNotifications } = require('../services/notificationService');
const { broadcastEvent } = require('../services/sseService');

const router = express.Router();

function normalizeMobile(mobile) {
  const raw = String(mobile || '').trim();
  const hasPlus = raw.startsWith('+');
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) return '';
  return hasPlus ? `+${digits}` : digits.slice(-10);
}

router.post('/leads', async (req, res, next) => {
  try {
    const { customerName, mobileNumber, city, serviceCode, description, simulateNotificationFailure } = req.body;

    if (!customerName?.trim() || !mobileNumber?.trim() || !city?.trim() || !serviceCode?.trim() || !description?.trim()) {
      return res.status(400).json({ error: 'All fields (customerName, mobileNumber, city, serviceCode, description) are required' });
    }

    const cleanMobile = normalizeMobile(mobileNumber);
    if (cleanMobile.length < 10) {
      return res.status(400).json({ error: 'Please provide a valid 10-digit mobile number' });
    }

    const service = await Service.findOne({ code: serviceCode.trim() });
    if (!service) {
      return res.status(400).json({ error: `Invalid serviceCode: ${serviceCode}` });
    }

    let lead;
    try {
      lead = await Lead.create({
        customerName: customerName.trim(),
        mobileNumber: cleanMobile,
        city: city.trim(),
        serviceCode: service.code,
        serviceName: service.name,
        description: description.trim(),
        allocationStatus: 'pending_allocation',
      });
    } catch (err) {
      if (err.code === 11000) {
        return res.status(409).json({
          error: `Duplicate enquiry: ${cleanMobile} has already submitted an enquiry for ${service.name}`,
          code: 'DUPLICATE_ENQUIRY',
        });
      }
      throw err;
    }

    const allocation = await allocateLead(lead._id);
    let notifications = [];

    if (allocation.allocated && allocation.assignments.length > 0) {
      notifications = await sendLeadNotifications(
        allocation.lead,
        allocation.assignments,
        allocation.providersByCode,
        { simulateFailure: Boolean(simulateNotificationFailure) }
      );
    }

    broadcastEvent('lead_distributed', {
      leadId: allocation.lead._id,
      serviceCode: allocation.lead.serviceCode,
      allocationStatus: allocation.lead.allocationStatus,
      assignedProviders: allocation.assignments.map((a) => a.providerCode),
      timestamp: new Date().toISOString(),
    });

    res.status(201).json({
      lead: allocation.lead,
      allocated: allocation.allocated,
      assignments: allocation.assignments,
      notifications,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/leads', async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { allocationStatus: status } : {};
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).limit(100).lean();
    res.json({ leads });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
