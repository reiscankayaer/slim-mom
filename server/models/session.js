const mongoose = require('mongoose');
const { SESSION_LIFETIME_SECONDS } = require('../helpers/constants');

// One document per login. Deleting it logs the user out, even if the token has not expired.
const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now, expires: SESSION_LIFETIME_SECONDS },
});

module.exports = mongoose.model('Session', sessionSchema);
