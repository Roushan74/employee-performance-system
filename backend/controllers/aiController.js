const asyncHandler = require('../utils/asyncHandler');
const { getAIRecommendations } = require('../services/aiService');
const Employee = require('../models/Employee');

// @desc    Generate AI Recommendation
// @route   POST /api/ai/recommend
// @access  Private
const generateRecommendation = asyncHandler(async (req, res) => {
  const { employeeId } = req.body;
  
  if (!employeeId) {
    res.status(400);
    throw new Error('Please provide an employee ID');
  }

  const employee = await Employee.findById(employeeId);
  if (!employee) {
    res.status(404);
    throw new Error('Employee not found');
  }

  const recommendation = await getAIRecommendations(employee);
  res.json(recommendation);
});

module.exports = { generateRecommendation };
