const express = require('express');
const notImplemented = require('../controllers/not-implemented');
const authenticate = require('../middlewares/authenticate');
const validateBody = require('../middlewares/validate-body');
const { addDiaryEntry, deleteDiaryEntry } = require('../controllers/diary');
const { addDiaryEntrySchema } = require('../schemas/diary');

const router = express.Router();

router.post(
  '/',
  authenticate,
  validateBody(addDiaryEntrySchema),
  addDiaryEntry
);
router.delete('/:entryId', authenticate, deleteDiaryEntry);
router.get('/:date', authenticate, notImplemented); // TODO G5

module.exports = router;
