const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Admin schema
const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

const Admin = mongoose.model('Admin', adminSchema);

// Register admin
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'All fields are required' });

    // Check if username exists
    const existing = await Admin.findOne({ username });
    if (existing) return res.status(400).json({ error: 'Username already exists' });

    const admin = new Admin({ username, password });
    await admin.save();

    res.json({ message: 'Admin registered successfully', admin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'All fields are required' });

    const admin = await Admin.findOne({ username, password });
    if (!admin) return res.status(400).json({ error: 'Invalid credentials' });

    res.json({ message: 'Login successful', admin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
