const express = require('express');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.post('/register', notImplemented); // TODO L2
router.post('/login', notImplemented); // TODO L2
router.post('/logout', authenticate, notImplemented); // TODO L3
router.post('/refresh', notImplemented); // TODO L8

module.exports = router;
