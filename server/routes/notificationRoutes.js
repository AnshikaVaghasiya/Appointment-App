const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// GET all notifications for doctors
router.get('/notifications/doctor', async (req, res) => {
  try {
    const notifications = await Notification.find({ forUserType: 'Doctor' }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications', details: err.message });
  }
});

// Route to send a notification to Patients
router.post('/send-notification', async (req, res) => {
  const { message, forUserType, userId } = req.body;

  try {
    const notification = new Notification({
      message,
      forUserType,
      userId,
    });
    await notification.save();
    res.status(201).json({ success: true, message: 'Notification sent successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send notification' });
  }
});

// Inside routes/notifications.js
router.put('/notifications/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByIdAndUpdate(id, { isRead: true }, { new: true });
    if (!notification) return res.status(404).json({ message: 'Notification not found' });

    res.json({ success: true, message: 'Marked as read', notification });
  } catch (err) {
    res.status(500).json({ error: 'Failed to mark notification as read' });
  }
});


module.exports = router;
