const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    serviceCode: { type: String, required: true, trim: true },
    serviceName: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    allocationStatus: {
      type: String,
      enum: ['allocated', 'pending_allocation'],
      default: 'allocated',
    },
    pendingReason: { type: String, default: null },
  },
  { timestamps: true }
);

// Enforce DB-level uniqueness: same mobile number cannot submit same service twice
leadSchema.index({ mobileNumber: 1, serviceCode: 1 }, { unique: true });

module.exports = mongoose.model('Lead', leadSchema);
