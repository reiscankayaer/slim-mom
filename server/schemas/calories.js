const Joi = require('joi');

const dailyRateSchema = Joi.object({
  gender: Joi.string().valid('female', 'male').required(),
  height: Joi.number().min(100).max(250).required(),
  age: Joi.number().integer().min(18).max(100).required(),
  currentWeight: Joi.number().min(20).max(500).required(),
  desiredWeight: Joi.number().min(20).max(500).required(),
  bloodType: Joi.number().integer().min(1).max(4).required(),
});

module.exports = { dailyRateSchema };
