const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

// Add a new complaint
router.post('/add', async (req, res) => {
  try {
    const { studentRollNumber, type, description } = req.body;
    if (!studentRollNumber || !type || !description) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const newComplaint = new Complaint({ studentRollNumber, type, description });
    await newComplaint.save();
    res.json({ message: 'Complaint submitted successfully', complaint: newComplaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit complaint', details: err.message });
  }
});

// Get all complaints
router.get('/', async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.json(complaints);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
});

// Update complaint status
router.put('/:id', async (req, res) => {
  try {
    const updated = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ message: 'Complaint updated successfully', complaint: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update complaint' });
  }
});

// Delete a complaint
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Complaint.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ message: 'Complaint deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete complaint' });
  }
});

module.exports = router;
