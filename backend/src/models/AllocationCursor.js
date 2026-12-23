const mongoose = require('mongoose');

const allocationCursorSchema = new mongoose.Schema(
  {
    serviceCode: { type: String, required: true, unique: true },
    nextIndex: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AllocationCursor', allocationCursorSchema);
