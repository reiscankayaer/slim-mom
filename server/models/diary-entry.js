const mongoose = require('mongoose');

const diaryEntrySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    date: { type: String, required: true },
    title: { type: String, required: true },
    weight: { type: Number, required: true, min: 0.01, max: 100000 },
    calories: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

diaryEntrySchema.index({ userId: 1, date: 1 });

module.exports = mongoose.model('DiaryEntry', diaryEntrySchema);
