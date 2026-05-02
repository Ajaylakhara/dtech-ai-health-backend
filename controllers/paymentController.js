const Payment = require('../models/Payment');

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private
exports.createPayment = async (req, res) => {
  try {
    const { appointmentId, patientId, amount, paymentMethod, transactionId } = req.body;

    const payment = await Payment.create({
      appointmentId,
      patientId,
      amount,
      paymentMethod,
      transactionId,
      status: 'completed', // Assuming instant completion for simplification
    });

    res.status(201).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private/Admin
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('patientId', 'name email').populate('appointmentId');
    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get user payments
// @route   GET /api/payments/user/:userId
// @access  Private
exports.getUserPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ patientId: req.params.userId }).populate('appointmentId');
    res.status(200).json({
      success: true,
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};
