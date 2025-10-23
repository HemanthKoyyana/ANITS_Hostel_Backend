const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Add a new student
router.post('/add', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: 'Student added successfully', student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get student by roll number
router.get('/:rollNumber', async (req, res) => {
  try {
    const student = await Student.findOne({ rollNumber: req.params.rollNumber });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update student by roll number
router.put('/:rollNumber', async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { rollNumber: req.params.rollNumber },
      req.body,
      { new: true }
    );
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student updated', student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete student by roll number
router.delete('/:rollNumber', async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({ rollNumber: req.params.rollNumber });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// Student Login Route
// =====================
router.post('/login', async (req, res) => {
  try {
    const { rollNumber } = req.body;

    if (!rollNumber) {
      return res.status(400).json({ error: 'Roll number is required' });
    }

    const student = await Student.findOne({ rollNumber });
    if (!student) return res.status(400).json({ error: 'Invalid roll number' });

    res.json({ message: 'Login successful', student });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
