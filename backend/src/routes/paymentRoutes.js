const express = require('express');
const crypto = require('crypto');
const Provider = require('../models/Provider');
const Payment = require('../models/Payment');
const WebhookEvent = require('../models/WebhookEvent');
const { verifySignature, processPaymentWebhook } = require('../services/webhookService');
const { broadcastEvent } = require('../services/sseService');

const router = express.Router();

router.post('/subscribe', async (req, res, next) => {
  try {
    const { providerCode, amount = 999 } = req.body;
    if (!providerCode) {
      return res.status(400).json({ error: 'providerCode is required' });
    }

    const provider = await Provider.findOne({ code: providerCode });
    if (!provider) {
      return res.status(404).json({ error: `Provider ${providerCode} not found` });
    }

    const gatewayOrderId = `order_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const payment = await Payment.create({
      providerId: provider._id,
      providerCode: provider.code,
      amount,
      status: 'pending',
      gatewayOrderId,
    });

    // Note: Subscription is NOT activated here; it only activates via verified webhook
    res.status(201).json({
      message: 'Subscription payment initiated (pending webhook confirmation)',
      payment,
    });
  } catch (err) {
    next(err);
  }
});

router.post('/webhook/payment-success', async (req, res, next) => {
  try {
    const secret = process.env.WEBHOOK_SECRET || 'prowider_webhook_secret_2026';
    const signature = req.headers['x-webhook-signature'];
    const rawBody = req.rawBody || JSON.stringify(req.body);

    if (!verifySignature(rawBody, signature, secret)) {
      return res.status(401).json({ error: 'Invalid or missing webhook signature' });
    }

    const result = await processPaymentWebhook(req.body);
    if (result.duplicate) {
      return res.status(200).json({
        ok: true,
        duplicate: true,
        message: result.message,
      });
    }

    broadcastEvent('provider_updated', {
      providerCode: result.provider?.code || result.payment?.providerCode,
      activated: result.activated,
      timestamp: new Date().toISOString(),
    });

    res.json({
      ok: true,
      duplicate: false,
      activated: result.activated,
      payment: result.payment,
      provider: result.provider,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/payments', async (req, res, next) => {
  try {
    const [payments, webhookEvents] = await Promise.all([
      Payment.find().sort({ createdAt: -1 }).limit(30).lean(),
      WebhookEvent.find().sort({ createdAt: -1 }).limit(30).lean(),
    ]);
    res.json({ payments, webhookEvents });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
