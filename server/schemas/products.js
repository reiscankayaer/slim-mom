const Joi = require('joi');

const searchProductsSchema = Joi.object({
  query: Joi.string().trim().min(1).max(100).required(),
});

module.exports = { searchProductsSchema };
