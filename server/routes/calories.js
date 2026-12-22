const express = require('express');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.post('/', notImplemented); // TODO K3
router.post('/private', authenticate, notImplemented); // TODO K4

module.exports = router;
