const NotificationLog = require('../models/NotificationLog');
const Lead = require('../models/Lead');
const Provider = require('../models/Provider');

async function deliverEmailMock(provider, lead, simulateFailure = false) {
  if (simulateFailure) {
    throw new Error(`SMTP delivery timeout for ${provider.email}`);
  }
  return { deliveredAt: new Date().toISOString(), to: provider.email, leadId: lead._id };
}

async function sendLeadNotifications(lead, assignments, providersByCode, options = {}) {
  const { simulateFailure = false } = options;
  const results = [];

  for (let i = 0; i < assignments.length; i++) {
    const assignment = assignments[i];
    const provider = providersByCode.get(assignment.providerCode);
    if (!provider) continue;

    // If simulateFailure is requested, fail the first provider's notification to demonstrate partial notification failure
    const shouldFail = simulateFailure && i === 0;
    let status = 'sent';
    let errorMessage = null;

    try {
      await deliverEmailMock(provider, lead, shouldFail);
    } catch (err) {
      status = 'failed';
      errorMessage = err.message;
    }

    const log = await NotificationLog.findOneAndUpdate(
      { leadId: lead._id, providerId: provider._id },
      {
        $set: {
          providerCode: provider.code,
          providerEmail: provider.email,
          status,
          errorMessage,
          lastAttemptAt: new Date(),
        },
        $setOnInsert: { attempts: 1, channel: 'email' },
      },
      { upsert: true, new: true }
    );
    results.push(log);
  }

  return results;
}

async function retryNotification(notificationId) {
  const log = await NotificationLog.findById(notificationId);
  if (!log) return null;

  const [lead, provider] = await Promise.all([
    Lead.findById(log.leadId),
    Provider.findById(log.providerId),
  ]);

  if (!lead || !provider) {
    throw new Error('Associated lead or provider not found');
  }

  await deliverEmailMock(provider, lead, false);
  log.status = 'sent';
  log.errorMessage = null;
  log.attempts += 1;
  log.lastAttemptAt = new Date();
  await log.save();

  return log;
}

module.exports = { sendLeadNotifications, retryNotification };
