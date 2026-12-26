const express = require('express');
const { searchProducts } = require('../controllers/products');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.get('/', authenticate, searchProducts);

module.exports = router;
