const mongoose = require('mongoose');

const allocationRuleSchema = new mongoose.Schema(
  {
    serviceCode: { type: String, required: true, unique: true },
    mandatory: [{ type: String, required: true }],
    pool: [{ type: String, required: true }],
    rotatingNeeded: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AllocationRule', allocationRuleSchema);
