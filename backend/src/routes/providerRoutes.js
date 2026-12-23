const express = require('express');
const Provider = require('../models/Provider');
const LeadAssignment = require('../models/LeadAssignment');
const Lead = require('../models/Lead');

const router = express.Router();

router.get('/providers', async (req, res, next) => {
  try {
    const { search = '', service = '', page = '1', limit = '5' } = req.query;
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 5));

    const providers = await Provider.find().sort({ code: 1 }).lean();
    const trimmedSearch = String(search).trim();
    const leadFilter = {};

    if (service) {
      leadFilter.serviceCode = service;
    }
    if (trimmedSearch) {
      const regex = new RegExp(trimmedSearch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      leadFilter.$or = [
        { customerName: regex },
        { mobileNumber: regex },
        { city: regex },
        { description: regex },
      ];
    }

    const matchingLeads = await Lead.find(leadFilter).select('_id').lean();
    const matchingLeadIds = matchingLeads.map((l) => l._id);

    const enrichedProviders = await Promise.all(
      providers.map(async (provider) => {
        const assignmentFilter = {
          providerId: provider._id,
          leadId: { $in: matchingLeadIds },
        };

        const [totalMatched, assignments] = await Promise.all([
          LeadAssignment.countDocuments(assignmentFilter),
          LeadAssignment.find(assignmentFilter)
            .sort({ createdAt: -1 })
            .skip((pageNum - 1) * limitNum)
            .limit(limitNum)
            .populate('leadId')
            .lean(),
        ]);

        const leads = assignments
          .filter((a) => a.leadId)
          .map((a) => ({
            assignmentId: a._id,
            role: a.role,
            assignedAt: a.createdAt,
            _id: a.leadId._id,
            customerName: a.leadId.customerName,
            mobileNumber: a.leadId.mobileNumber,
            city: a.leadId.city,
            serviceCode: a.leadId.serviceCode,
            serviceName: a.leadId.serviceName,
            description: a.leadId.description,
            createdAt: a.leadId.createdAt,
          }));

        return {
          ...provider,
          remainingQuota: Math.max(0, provider.monthlyQuota - provider.leadsUsed),
          leads,
          pagination: {
            page: pageNum,
            limit: limitNum,
            total: totalMatched,
            totalPages: Math.max(1, Math.ceil(totalMatched / limitNum)),
          },
        };
      })
    );

    res.json({ providers: enrichedProviders });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
