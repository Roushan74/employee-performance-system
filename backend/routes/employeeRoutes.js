const express = require('express');
const router = express.Router();
const {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');
const { check } = require('express-validator');

// Important to put /search before /:id so it doesn't get parsed as an ID
router.get('/search', protect, searchEmployees);

router.route('/')
  .get(protect, getEmployees)
  .post(
    protect,
    [
      check('name', 'Name is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail(),
      check('department', 'Department is required').not().isEmpty(),
      check('experience', 'Experience must be a number').isNumeric(),
      check('performanceScore', 'Score must be a number between 0 and 100').isFloat({ min: 0, max: 100 }),
    ],
    addEmployee
  );

router.route('/:id')
  .get(protect, getEmployeeById)
  .put(
    protect,
    [
      check('performanceScore', 'Score must be a number between 0 and 100').optional().isFloat({ min: 0, max: 100 }),
      check('experience', 'Experience must be a number').optional().isNumeric(),
    ],
    updateEmployee
  )
  .delete(protect, deleteEmployee);

module.exports = router;
