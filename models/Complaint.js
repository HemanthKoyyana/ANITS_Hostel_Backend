const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  studentRollNumber: { type: String, required: true },
  type: { type: String, required: true }, // Plumbing, Electrical, Carpentry, Ragging
  description: { type: String, required: true },
  status: { type: String, default: 'Pending' }, // Pending, Resolved
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
