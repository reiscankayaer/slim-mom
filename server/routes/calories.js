const express = require('express');
const { getDailyRate } = require('../controllers/calories');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');
const validateBody = require('../middlewares/validate-body');
const { dailyRateSchema } = require('../schemas/calories');

const router = express.Router();

router.post('/', validateBody(dailyRateSchema), getDailyRate);
router.post('/private', authenticate, notImplemented); // TODO K4

module.exports = router;
