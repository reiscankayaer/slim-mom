const express = require('express');
const { register, login } = require('../controllers/auth');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');
const validateBody = require('../middlewares/validate-body');
const { registerSchema, loginSchema } = require('../schemas/auth');

const router = express.Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/logout', authenticate, notImplemented); // TODO L3
router.post('/refresh', notImplemented); // TODO L8

module.exports = router;
