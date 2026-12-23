const mongoose = require('mongoose');

const notificationLogSchema = new mongoose.Schema(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      required: true,
    },
    providerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
    },
    providerCode: { type: String, required: true },
    providerEmail: { type: String, required: true },
    channel: { type: String, default: 'email' },
    status: {
      type: String,
      enum: ['sent', 'failed'],
      required: true,
    },
    attempts: { type: Number, required: true, default: 1 },
    errorMessage: { type: String, default: null },
    lastAttemptAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

notificationLogSchema.index({ leadId: 1, providerId: 1 }, { unique: true });

module.exports = mongoose.model('NotificationLog', notificationLogSchema);
