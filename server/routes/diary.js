const express = require('express');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');

const router = express.Router();

router.post('/', authenticate, notImplemented); // TODO G4
router.delete('/:entryId', authenticate, notImplemented); // TODO G4
router.get('/:date', authenticate, notImplemented); // TODO G5

module.exports = router;
