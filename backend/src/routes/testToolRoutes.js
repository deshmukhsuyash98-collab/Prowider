const express = require('express');
const crypto = require('crypto');
const Provider = require('../models/Provider');
const Lead = require('../models/Lead');
const { requireTestAdmin } = require('../middleware/adminAuth');
const { signPayload, verifySignature, processPaymentWebhook } = require('../services/webhookService');
const { allocateLead } = require('../services/allocationService');
const { sendLeadNotifications } = require('../services/notificationService');
const { broadcastEvent } = require('../services/sseService');

const router = express.Router();

router.use('/test-tools', requireTestAdmin);

router.post('/test-tools/verify-key', (req, res) => {
  res.json({ ok: true, message: 'Admin key verified' });
});

router.post('/test-tools/toggle-provider', async (req, res, next) => {
  try {
    const { providerCode, isActive } = req.body;
    const provider = await Provider.findOneAndUpdate(
      { code: providerCode },
      { $set: { isActive: Boolean(isActive) } },
      { new: true }
    );
    if (!provider) return res.status(404).json({ error: 'Provider not found' });

    broadcastEvent('provider_updated', { providerCode: provider.code, isActive: provider.isActive });
    res.json({ provider });
  } catch (err) {
    next(err);
  }
});

router.post('/test-tools/simulate-webhook', async (req, res, next) => {
  try {
    const { gatewayOrderId, eventId, status = 'success', invalidSignature = false, failureReason } = req.body;
    if (!gatewayOrderId) {
      return res.status(400).json({ error: 'gatewayOrderId is required' });
    }

    const payload = {
      eventId: eventId || `evt_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
      eventType: status === 'success' ? 'payment.succeeded' : 'payment.failed',
      gatewayOrderId,
      status,
      failureReason,
    };

    const rawBody = JSON.stringify(payload);
    const secret = process.env.WEBHOOK_SECRET || 'prowider_webhook_secret_2026';
    const signature = invalidSignature ? 'invalid_tampered_signature_000' : signPayload(rawBody, secret);

    if (!verifySignature(rawBody, signature, secret)) {
      return res.status(401).json({
        ok: false,
        rejected: true,
        error: 'Invalid webhook signature rejected (401 Unauthorized)',
        eventId: payload.eventId,
      });
    }

    const result = await processPaymentWebhook(payload);
    if (!result.duplicate) {
      broadcastEvent('provider_updated', {
        providerCode: result.provider?.code || result.payment?.providerCode,
        activated: result.activated,
      });
    }

    res.json({ ok: true, ...result, eventId: payload.eventId });
  } catch (err) {
    next(err);
  }
});

router.post('/test-tools/retry-allocation/:leadId', async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.leadId);
    if (!lead) return res.status(404).json({ error: 'Lead not found' });

    const allocation = await allocateLead(lead._id);
    if (allocation.allocated && allocation.assignments.length > 0) {
      await sendLeadNotifications(allocation.lead, allocation.assignments, allocation.providersByCode);
    }

    broadcastEvent('lead_distributed', {
      leadId: allocation.lead._id,
      allocationStatus: allocation.lead.allocationStatus,
    });

    res.json({
      allocated: allocation.allocated,
      lead: allocation.lead,
      assignments: allocation.assignments,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
