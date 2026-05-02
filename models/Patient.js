const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a patient name'],
  },
  age: {
    type: Number,
    required: [true, 'Please add an age'],
  },
  gender: {
    type: String,
    required: [true, 'Please select gender'],
    enum: ['Male', 'Female', 'Other'],
  },
  contact: {
    type: String,
    required: [true, 'Please add a contact number'],
  },
  address: {
    type: String,
    required: [true, 'Please add an address'],
  },
  bloodGroup: {
    type: String,
  },
  history: {
    type: String,
  },
  isActive: {
    type: Boolean,
    default: true,
  }
}, {
  timestamps: true,
});

module.exports = mongoose.model('Patient', patientSchema);
