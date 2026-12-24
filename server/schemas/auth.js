const Joi = require('joi');

const email = Joi.string().trim().lowercase().email().required();

const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required(),
  email,
  // bcrypt only reads the first 72 bytes.
  password: Joi.string().min(8).max(72, 'utf8').required(),
});

const loginSchema = Joi.object({
  email,
  password: Joi.string().required(),
});

const refreshSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

module.exports = { registerSchema, loginSchema, refreshSchema };
