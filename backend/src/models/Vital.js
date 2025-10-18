const mongoose = require('mongoose');

const vitalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
    type: { type: String, enum: ['bp', 'sugar', 'weight', 'spo2', 'pulse', 'temp'], required: true },
    systolic: { type: Number },
    diastolic: { type: Number },
    value: { type: Number },
    unit: { type: String },
    recordedAt: { type: Date, default: Date.now },
    note: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Vital', vitalSchema);
