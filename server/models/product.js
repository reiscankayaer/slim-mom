const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  categories: { type: String, required: true },
  weight: { type: Number, required: true, min: 1 },
  title: { type: String, required: true },
  calories: { type: Number, min: 0 },
  groupBloodNotAllowed: {
    type: [Boolean],
    required: true,
    validate: {
      validator: (values) =>
        values.length === 5 &&
        values[0] === null &&
        values.slice(1).every((value) => typeof value === 'boolean'),
      message: 'Invalid blood group flags',
    },
  },
});

module.exports = mongoose.model('Product', productSchema);
