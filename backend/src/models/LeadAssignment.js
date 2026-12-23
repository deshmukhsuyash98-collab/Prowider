const mongoose = require('mongoose');

const leadAssignmentSchema = new mongoose.Schema(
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
    serviceCode: { type: String, required: true },
    role: {
      type: String,
      enum: ['mandatory', 'rotating'],
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent assigning the same lead to the same provider twice
leadAssignmentSchema.index({ leadId: 1, providerId: 1 }, { unique: true });
leadAssignmentSchema.index({ providerId: 1, createdAt: -1 });

module.exports = mongoose.model('LeadAssignment', leadAssignmentSchema);
