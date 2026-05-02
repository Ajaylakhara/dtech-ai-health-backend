const Doctor = require('../models/Doctor');
const User = require('../models/User');
const Department = require('../models/Department');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Get all active doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({ status: 'active' })
      .populate('userId', 'name email profileImage')
      .populate({ path: 'departmentId', select: 'name', model: 'Department' });
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create doctor profile
// @route   POST /api/doctors
// @access  Private/Admin
const createDoctor = async (req, res) => {
  const { userId, specialization, experience, fees, availability } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user || user.role !== 'doctor') {
      return res.status(400).json({ message: 'User is not a doctor' });
    }

    const doctorExists = await Doctor.findOne({ userId });
    if (doctorExists) {
      return res.status(400).json({ message: 'Doctor profile already exists' });
    }

    const doctor = await Doctor.create({
      userId,
      specialization,
      experience,
      fees,
      availability,
    });

    res.status(201).json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// @desc    Insert a new doctor directly from admin panel
// @route   POST /api/doctors/insert
// @access  Private/Admin
const insertDoctor = async (req, res) => {
  const { doctorName, departmentId, problem_Treated, availability, image, patientsCount } = req.body;
  
  try {
     // Create User account for the doctor
     const newUser = await User.create({
         name: doctorName,
         email: `dr.${doctorName.replace(/\s/g, '').toLowerCase()}${Date.now()}@hospital.com`,
         password: 'password123',
         role: 'doctor',
         profileImage: image || '',
     });

     // Map the frontend's simple dropdown to the nested schema
     const formattedAvailability = [{
        day: availability || 'Mon-Fri',
        timeSlots: ['09:00 AM - 05:00 PM']
     }];

     // Create Doctor profile
     const doctor = await Doctor.create({
         userId: newUser._id,
         departmentId: departmentId,
         specialization: problem_Treated || 'General',
         experience: 5,
         fees: 500,
         availability: formattedAvailability,
         patientsCount: patientsCount || 0,
     });
     
     res.status(201).json(doctor);
  } catch (error) {
     res.status(500).json({ message: error.message });
  }
};

// @desc    Login a doctor
// @route   POST /api/doctors/login
// @access  Public
const loginDoctor = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select('+password');
    if (!user || user.role !== 'doctor') {
      return res.status(401).json({ message: 'Invalid credentials or not a doctor' });
    }
    if (await user.matchPassword(password)) {
      const doctorProfile = await Doctor.findOne({ userId: user._id });
      res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        doctorProfile,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/:id
// @access  Private/Doctor or Admin
const updateDoctor = async (req, res) => {
  const { doctorName, departmentId, problem_Treated, experience, fees, availability, status, image, patientsCount } = req.body;
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }
    
    // Update Doctor specific fields
    // Extract ID if departmentId is an object
    const finalDeptId = (departmentId && typeof departmentId === 'object') ? departmentId._id : departmentId;
    
    doctor.departmentId = finalDeptId || doctor.departmentId;
    doctor.specialization = problem_Treated || doctor.specialization;
    doctor.experience = experience || doctor.experience;
    doctor.fees = fees || doctor.fees;
    if (availability) {
      doctor.availability = [{ day: availability, timeSlots: ['09:00 AM - 05:00 PM'] }];
    }
    doctor.status = status || doctor.status;
    if (patientsCount !== undefined) {
      doctor.patientsCount = patientsCount;
    }
    const updatedDoctor = await doctor.save();

    // Update the linked User profile fields if provided
    if (doctorName || image !== undefined) {
      const user = await User.findById(doctor.userId);
      if (user) {
        if (doctorName) user.name = doctorName;
        if (image !== undefined) user.profileImage = image;
        await user.save();
      }
    }

    res.json(updatedDoctor);
  } catch (error) {
    console.error('Update Doctor Error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete doctor
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    // Delete the doctor profile and the user account linked to it
    await User.findByIdAndDelete(doctor.userId);
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: 'Doctor and associated User account removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDoctors,
  createDoctor,
  insertDoctor,
  loginDoctor,
  updateDoctor,
  deleteDoctor,
};
