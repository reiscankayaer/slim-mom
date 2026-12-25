const HttpError = require('../helpers/http-error');
const Product = require('../models/product');
const { searchProductsSchema } = require('../schemas/products');

const MAX_SEARCH_RESULTS = 50;
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const searchProducts = async (req, res) => {
  const { error, value } = searchProductsSchema.validate(req.query, {
    errors: { wrap: { label: false } },
  });
  if (error) throw new HttpError(400, error.message);

  const products = await Product.find({
    title: { $regex: escapeRegex(value.query), $options: 'i' },
  })
    .select('_id title weight calories')
    .sort({ title: 1, _id: 1 })
    .limit(MAX_SEARCH_RESULTS)
    .lean();

  res.json({ products });
};

module.exports = { searchProducts };
