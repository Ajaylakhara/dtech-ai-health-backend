const express = require('express');
const router = express.Router();
const { getDoctors, createDoctor, insertDoctor, loginDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.get('/', getDoctors);
router.post('/', protect, authorize('admin'), createDoctor);
router.post('/insert', insertDoctor);
router.post('/login', loginDoctor);
router.put('/:id', protect, authorize('admin', 'doctor'), updateDoctor);
router.delete('/:id', protect, authorize('admin'), deleteDoctor);

module.exports = router;
