const HttpError = require('../helpers/http-error');
const Product = require('../models/product');
const DiaryEntry = require('../models/diary-entry');
const { objectIdSchema, dateSchema } = require('../schemas/diary');

const addDiaryEntry = async (req, res) => {
  const { productId, date, weight } = req.body;
  const product = await Product.findById(productId).lean();
  if (!product) throw new HttpError(404, 'Product not found');
  if (!Number.isFinite(product.calories)) {
    throw new HttpError(422, 'Product calorie information is unavailable');
  }

  const calories = (product.calories / product.weight) * weight;
  const entry = await DiaryEntry.create({
    userId: req.user.id,
    productId: product._id,
    date,
    title: product.title,
    weight,
    calories,
  });

  res.status(201).json({
    entry: {
      _id: entry.id,
      productId: entry.productId,
      date: entry.date,
      title: entry.title,
      weight: entry.weight,
      calories: entry.calories,
    },
  });
};

const deleteDiaryEntry = async (req, res) => {
  const { error, value } = objectIdSchema.validate(req.params.entryId);
  if (error) throw new HttpError(400, 'Invalid entry ID');

  const entry = await DiaryEntry.findOneAndDelete({
    _id: value,
    userId: req.user.id,
  });
  if (!entry) throw new HttpError(404, 'Diary entry not found');
  res.status(204).end();
};

const getDiaryDay = async (req, res) => {
  const { error, value: date } = dateSchema.validate(req.params.date);
  if (error) throw new HttpError(400, 'Invalid date');

  const entries = await DiaryEntry.find({ userId: req.user.id, date })
    .select('_id productId date title weight calories')
    .sort({ createdAt: 1, _id: 1 })
    .lean();

  const totalCalories = entries.reduce(
    (total, entry) => total + entry.calories,
    0
  );

  res.json({ date, entries, totalCalories });
};

module.exports = { addDiaryEntry, deleteDiaryEntry, getDiaryDay };
