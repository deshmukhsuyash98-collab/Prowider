const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    providerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Provider',
      required: true,
    },
    providerCode: { type: String, required: true },
    amount: { type: Number, required: true, default: 999 },
    currency: { type: String, default: 'INR' },
    status: {
      type: String,
      enum: ['pending', 'succeeded', 'failed'],
      default: 'pending',
    },
    gatewayOrderId: { type: String, required: true, unique: true },
    failureReason: { type: String, default: null },
    activatedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
