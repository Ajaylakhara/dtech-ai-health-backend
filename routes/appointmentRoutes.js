const express = require('express');
const router = express.Router();
const {
  bookAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.post('/', protect, bookAppointment);
router.get('/my-appointments', protect, getMyAppointments);
router.get('/doctor-appointments', protect, authorize('doctor', 'admin'), getDoctorAppointments);
router.patch('/:id/status', protect, authorize('doctor', 'admin'), updateAppointmentStatus);
router.delete('/:id', protect, deleteAppointment);

module.exports = router;
