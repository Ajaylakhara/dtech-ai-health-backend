const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  departmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true,
  },
  specialization: {
    type: String,
    required: [true, 'Please add a specialization'],
  },
  experience: {
    type: Number,
    required: [true, 'Please add experience in years'],
  },
  fees: {
    type: Number,
    required: [true, 'Please add consultation fees'],
  },
  availability: [{
    day: { type: String, required: true },
    timeSlots: [{ type: String, required: true }]
  }],
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  patientsCount: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Doctor', doctorSchema);
