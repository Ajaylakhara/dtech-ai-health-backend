const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private
const bookAppointment = async (req, res) => {
  const { 
    doctorId, 
    appointmentDate, 
    appointmentTime, 
    name, 
    age, 
    specialization, 
    paymentMethod,
    reason 
  } = req.body;

  console.log('Extracted doctorId:', doctorId);
  console.log('Extracted appointmentDate:', appointmentDate);
  console.log('Extracted appointmentTime:', appointmentTime);

  try {
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      console.log('Doctor not found:', doctorId);
      return res.status(404).json({ message: 'Doctor not found' });
    }

    console.log('Doctor found:', doctor.userId);

    const appointmentData = {
      patientId: req.user._id,
      doctorId: doctorId,
      patientName: name,
      patientAge: age ? Number(age) : undefined,
      specialization: specialization,
      paymentMethod: paymentMethod,
      date: appointmentDate,
      time: appointmentTime,
      reason: reason || '',
    };

    console.log('Attempting to create appointment with data:', JSON.stringify(appointmentData, null, 2));

    const appointment = await Appointment.create(appointmentData);

    console.log('Appointment created successfully:', appointment._id);
    res.status(201).json(appointment);
  } catch (error) {
    console.error('Appointment Creation Error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's appointments
// @route   GET /api/appointments/my-appointments
// @access  Private
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user._id })
      .populate('doctorId', 'specialization')
      .populate({
        path: 'doctorId',
        populate: { path: 'userId', select: 'name' }
      });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get doctor's appointments
// @route   GET /api/appointments/doctor-appointments
// @access  Private/Doctor
const getDoctorAppointments = async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      const appointments = await Appointment.find()
        .populate('patientId', 'name email')
        .populate({
          path: 'doctorId',
          populate: { path: 'userId', select: 'name email' }
        });
      return res.json(appointments);
    }

    const doctor = await Doctor.findOne({ userId: req.user._id });
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    const appointments = await Appointment.find({ doctorId: doctor._id })
      .populate('patientId', 'name email');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update appointment status
// @route   PATCH /api/appointments/:id/status
// @access  Private/Doctor/Admin
const updateAppointmentStatus = async (req, res) => {
  const { status } = req.body;

  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Verify if the doctor is the one assigned to the appointment or if user is admin
    const doctor = await Doctor.findOne({ userId: req.user._id });
    if (req.user.role !== 'admin' && (!doctor || doctor._id.toString() !== appointment.doctorId.toString())) {
      return res.status(403).json({ message: 'Not authorized to update this appointment' });
    }

    appointment.status = status;
    await appointment.save();

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an appointment
// @route   DELETE /api/appointments/:id
// @access  Private
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Verify if looking at own appointment or admin
    if (appointment.patientId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await appointment.deleteOne();
    res.json({ message: 'Appointment removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  deleteAppointment,
};
