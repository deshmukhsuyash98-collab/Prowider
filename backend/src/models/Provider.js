const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    servicesOffered: [{ type: String, required: true }],
    monthlyQuota: { type: Number, required: true, default: 10, min: 0 },
    leadsUsed: { type: Number, required: true, default: 0, min: 0 },
    isActive: { type: Boolean, required: true, default: true },
    subscriptionStatus: {
      type: String,
      enum: ['active', 'pending', 'inactive'],
      default: 'active',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Provider', providerSchema);
