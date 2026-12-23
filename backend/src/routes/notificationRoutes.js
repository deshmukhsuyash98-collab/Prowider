const express = require('express');
const NotificationLog = require('../models/NotificationLog');
const { retryNotification } = require('../services/notificationService');
const { broadcastEvent } = require('../services/sseService');

const router = express.Router();

router.get('/notifications', async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const notifications = await NotificationLog.find(filter)
      .sort({ updatedAt: -1 })
      .limit(50)
      .populate('leadId', 'customerName mobileNumber serviceName')
      .lean();
    res.json({ notifications });
  } catch (err) {
    next(err);
  }
});

router.post('/notifications/:id/retry', async (req, res, next) => {
  try {
    const log = await retryNotification(req.params.id);
    if (!log) {
      return res.status(404).json({ error: 'Notification log not found' });
    }
    broadcastEvent('notification_updated', {
      notificationId: log._id,
      status: log.status,
      timestamp: new Date().toISOString(),
    });
    res.json({ message: 'Notification resent successfully', notification: log });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
