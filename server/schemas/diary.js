const Joi = require('joi');

const objectIdSchema = Joi.string().hex().length(24).required();
const dateSchema = Joi.string()
  .pattern(/^\d{4}-\d{2}-\d{2}$/)
  .custom((value, helpers) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    if (
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      return helpers.error('any.invalid');
    }
    return value;
  })
  .required();

const addDiaryEntrySchema = Joi.object({
  productId: objectIdSchema,
  date: dateSchema,
  weight: Joi.number().strict().min(0.01).max(100000).required(),
});

module.exports = { addDiaryEntrySchema, objectIdSchema, dateSchema };
