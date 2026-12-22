const express = require('express');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.get('/', authenticate, notImplemented); // TODO G3

module.exports = router;
