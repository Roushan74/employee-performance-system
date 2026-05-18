const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Please add a name'] },
  email: { type: String, required: [true, 'Please add an email'], unique: true },
  department: { type: String, required: [true, 'Please add a department'] },
  skills: { type: [String], required: true, default: [] },
  performanceScore: { type: Number, required: true, min: 0, max: 100 },
  experience: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
