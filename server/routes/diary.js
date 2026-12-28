const express = require('express');
const authenticate = require('../middlewares/authenticate');
const validateBody = require('../middlewares/validate-body');
const {
  addDiaryEntry,
  deleteDiaryEntry,
  getDiaryDay,
} = require('../controllers/diary');
const { addDiaryEntrySchema } = require('../schemas/diary');

const router = express.Router();

router.post(
  '/',
  authenticate,
  validateBody(addDiaryEntrySchema),
  addDiaryEntry
);
router.delete('/:entryId', authenticate, deleteDiaryEntry);
router.get('/:date', authenticate, getDiaryDay);

module.exports = router;
