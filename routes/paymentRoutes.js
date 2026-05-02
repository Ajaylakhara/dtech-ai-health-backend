const express = require('express');
const {
  createPayment,
  getPayments,
  getUserPayments
} = require('../controllers/paymentController');

const router = express.Router();

router.route('/')
  .post(createPayment)
  .get(getPayments);

router.route('/user/:userId')
  .get(getUserPayments);

module.exports = router;
