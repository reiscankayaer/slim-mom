const express = require('express');
const { register, login, refresh, logout } = require('../controllers/auth');
const authenticate = require('../middlewares/authenticate');
const validateBody = require('../middlewares/validate-body');
const { registerSchema, loginSchema, refreshSchema } = require('../schemas/auth');

const router = express.Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/refresh', validateBody(refreshSchema), refresh);
router.post('/logout', authenticate, logout);

module.exports = router;
