const Product = require('../models/product');

// A category is listed when at least this share of its products is not allowed.
// Without it, a few products would put all vegetables on the list.
const MIN_NOT_ALLOWED_SHARE = 0.25;

const GENDER_OFFSET = { female: -161, male: 5 };

const calculateDailyRate = ({ gender, height, age, currentWeight, desiredWeight }) => {
  const rate =
    10 * currentWeight +
    6.25 * height -
    5 * age +
    GENDER_OFFSET[gender] -
    10 * (currentWeight - desiredWeight);
  return Math.round(rate * 10) / 10;
};

const findNotAllowedProducts = async bloodType => {
  // groupBloodNotAllowed[1] is for blood type 1, and so on. Index 0 is not used.
  const isNotAllowed = { $arrayElemAt: ['$groupBloodNotAllowed', bloodType] };
  const categories = await Product.aggregate([
    { $group: { _id: '$categories', share: { $avg: { $cond: [isNotAllowed, 1, 0] } } } },
    { $match: { share: { $gte: MIN_NOT_ALLOWED_SHARE } } },
    { $sort: { share: -1, _id: 1 } },
  ]);
  return categories.map(category => category._id);
};

module.exports = { calculateDailyRate, findNotAllowedProducts };
