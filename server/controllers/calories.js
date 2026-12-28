const { calculateDailyRate, findNotAllowedProducts } = require('../helpers/calories');

const calculateResult = async data => ({
  dailyRate: calculateDailyRate(data),
  notAllowedProducts: await findNotAllowedProducts(data.bloodType),
});

const getDailyRate = async (req, res) => {
  res.json(await calculateResult(req.body));
};

const saveDailyRate = async (req, res) => {
  const result = await calculateResult(req.body);
  await req.user.set(result).save();
  res.json(result);
};

const getSavedDailyRate = async (req, res) => {
  const { dailyRate, notAllowedProducts } = req.user;
  res.json({ dailyRate, notAllowedProducts });
};

module.exports = { getDailyRate, saveDailyRate, getSavedDailyRate };
