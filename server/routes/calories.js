const express = require('express');
const { getDailyRate, saveDailyRate, getSavedDailyRate } = require('../controllers/calories');
const authenticate = require('../middlewares/authenticate');
const validateBody = require('../middlewares/validate-body');
const { dailyRateSchema } = require('../schemas/calories');

const router = express.Router();

router.post('/', validateBody(dailyRateSchema), getDailyRate);
router.post('/private', authenticate, validateBody(dailyRateSchema), saveDailyRate);
router.get('/private', authenticate, getSavedDailyRate);

module.exports = router;
