const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a department name'],
    unique: true,
  },
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  headOfDepartment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  consultationFee: {
    type: Number,
    default: 0,
  }
}, {
  timestamps: true,
  strict: false
});

module.exports = mongoose.model('Department', departmentSchema);
