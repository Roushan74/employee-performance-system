const Employee = require('../models/Employee');
const asyncHandler = require('../utils/asyncHandler');
const { validationResult } = require('express-validator');

// @desc    Add Employee
// @route   POST /api/employees
// @access  Private
const addEmployee = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(e => e.msg).join(', '));
  }

  const { name, email, department, skills, performanceScore, experience } = req.body;

  const employeeExists = await Employee.findOne({ email });
  if (employeeExists) {
    res.status(400);
    throw new Error('Employee already exists');
  }

  const employee = await Employee.create({
    name, email, department, skills, performanceScore, experience
  });

  res.status(201).json(employee);
});

// @desc    Get all employees
// @route   GET /api/employees
// @access  Private
const getEmployees = asyncHandler(async (req, res) => {
  const employees = await Employee.find({});
  res.json(employees);
});

// @desc    Get single employee
// @route   GET /api/employees/:id
// @access  Private
const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);
  if (employee) {
    res.json(employee);
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
});

// @desc    Update employee
// @route   PUT /api/employees/:id
// @access  Private
const updateEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    employee.name = req.body.name || employee.name;
    employee.email = req.body.email || employee.email;
    employee.department = req.body.department || employee.department;
    employee.skills = req.body.skills || employee.skills;
    employee.performanceScore = req.body.performanceScore || employee.performanceScore;
    employee.experience = req.body.experience || employee.experience;

    const updatedEmployee = await employee.save();
    res.json(updatedEmployee);
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
});

// @desc    Delete employee
// @route   DELETE /api/employees/:id
// @access  Private
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    await employee.deleteOne();
    res.json({ message: 'Employee removed' });
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
});

// @desc    Search employees
// @route   GET /api/employees/search
// @access  Private
const searchEmployees = asyncHandler(async (req, res) => {
  const { name, department, skill, score } = req.query;
  let query = {};

  if (name) query.name = { $regex: name, $options: 'i' };
  if (department) query.department = { $regex: department, $options: 'i' };
  if (skill) query.skills = { $regex: skill, $options: 'i' };
  if (score) {
    // Just a basic score filter (greater than or eq)
    query.performanceScore = { $gte: Number(score) };
  }

  const employees = await Employee.find(query);
  res.json(employees);
});

module.exports = {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
};
