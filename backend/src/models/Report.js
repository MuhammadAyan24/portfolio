const mongoose = require('mongoose');

const aiSummarySchema = new mongoose.Schema(
  {
    english: { type: String },
    romanUrdu: { type: String },
    model: { type: String },
    version: { type: String },
  },
  { _id: false }
);

const reportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
    title: { type: String },
    fileUrl: { type: String, required: true },
    fileType: { type: String, enum: ['pdf', 'image', 'other'], default: 'other' },
    notes: { type: String },
    aiSummary: aiSummarySchema,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Report', reportSchema);
