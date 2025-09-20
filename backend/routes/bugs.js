const express = require('express');
const { body } = require('express-validator');
const {
  createBug,
  getBugs,
  getBug,
  updateBug,
  deleteBug,
  getBugStats
} = require('../controllers/bugController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

const createBugValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('severity').isIn(['Low', 'Medium', 'High']).withMessage('Severity must be Low, Medium, or High')
];

const updateBugValidation = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty').isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('description').optional().trim().notEmpty().withMessage('Description cannot be empty').isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('severity').optional().isIn(['Low', 'Medium', 'High']).withMessage('Severity must be Low, Medium, or High'),
  body('status').optional().isIn(['Open', 'In Progress', 'Closed']).withMessage('Status must be Open, In Progress, or Closed')
];

router.post('/', auth, createBugValidation, createBug);
router.get('/', auth, getBugs);
router.get('/stats', auth, getBugStats);
router.get('/:id', auth, getBug);
router.put('/:id', auth, updateBugValidation, updateBug);
router.delete('/:id', auth, adminAuth, deleteBug);

module.exports = router;