const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // Left out of queries by default. Ask for it with .select('+passwordHash').
    passwordHash: { type: String, required: true, select: false },
    // The last result from the calculator. Empty until the user fills in the form.
    dailyRate: { type: Number, default: null },
    notAllowedProducts: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
