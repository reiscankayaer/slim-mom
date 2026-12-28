const { calculateDailyRate, findNotAllowedProducts } = require('../helpers/calories');

const getDailyRate = async (req, res) => {
  const notAllowedProducts = await findNotAllowedProducts(req.body.bloodType);
  res.json({ dailyRate: calculateDailyRate(req.body), notAllowedProducts });
};

module.exports = { getDailyRate };
