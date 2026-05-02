const express = require('express');
const {
  createNotification,
  getUserNotifications,
  markAsRead
} = require('../controllers/notificationController');

const router = express.Router();

router.route('/')
  .post(createNotification);

router.route('/user/:userId')
  .get(getUserNotifications);

router.route('/:id/read')
  .put(markAsRead);

module.exports = router;
