const crypto = require('crypto');
const Payment = require('../models/Payment');
const Provider = require('../models/Provider');
const WebhookEvent = require('../models/WebhookEvent');

function signPayload(payload, secret) {
  const body = typeof payload === 'string' ? payload : JSON.stringify(payload);
  return crypto.createHmac('sha256', secret).update(body).digest('hex');
}

function verifySignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;
  const expected = signPayload(rawBody, secret);
  const sigBuf = Buffer.from(String(signature), 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

async function processPaymentWebhook(payload) {
  const { eventId, eventType, gatewayOrderId, status, failureReason } = payload;
  if (!eventId || !gatewayOrderId || !status) {
    const err = new Error('Missing required webhook fields: eventId, gatewayOrderId, status');
    err.statusCode = 400;
    throw err;
  }

  const existingEvent = await WebhookEvent.findOne({ eventId });
  if (existingEvent) {
    return { duplicate: true, message: 'Webhook event already processed', event: existingEvent };
  }

  const payment = await Payment.findOne({ gatewayOrderId });
  if (!payment) {
    const err = new Error(`Payment order ${gatewayOrderId} not found`);
    err.statusCode = 404;
    throw err;
  }

  if (payment.status === 'succeeded') {
    const event = await WebhookEvent.create({
      eventId,
      eventType: eventType || 'payment.duplicate_order',
      paymentId: payment._id,
      gatewayOrderId,
      status: 'ignored',
      payload,
    });
    return { duplicate: true, message: 'Payment already succeeded; quota not reset again', event };
  }

  if (status === 'failed') {
    payment.status = 'failed';
    payment.failureReason = failureReason || 'Payment declined by gateway';
    await payment.save();

    const event = await WebhookEvent.create({
      eventId,
      eventType: eventType || 'payment.failed',
      paymentId: payment._id,
      gatewayOrderId,
      status: 'failed_payment',
      payload,
    });

    return { duplicate: false, activated: false, payment, event };
  }

  if (status !== 'success') {
    const err = new Error(`Unsupported payment status: ${status}`);
    err.statusCode = 400;
    throw err;
  }

  // Record WebhookEvent first (unique eventId guards against concurrent duplicate webhooks)
  let event;
  try {
    event = await WebhookEvent.create({
      eventId,
      eventType: eventType || 'payment.succeeded',
      paymentId: payment._id,
      gatewayOrderId,
      status: 'processed',
      payload,
    });
  } catch (err) {
    if (err.code === 11000) {
      return { duplicate: true, message: 'Duplicate webhook event rejected concurrently' };
    }
    throw err;
  }

  payment.status = 'succeeded';
  payment.activatedAt = new Date();
  await payment.save();

  const provider = await Provider.findByIdAndUpdate(
    payment.providerId,
    {
      $set: {
        subscriptionStatus: 'active',
        isActive: true,
        leadsUsed: 0,
        monthlyQuota: 10,
      },
    },
    { new: true }
  );

  return { duplicate: false, activated: true, payment, provider, event };
}

module.exports = { signPayload, verifySignature, processPaymentWebhook };
