const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Notification = require('../models/Notification');

router.post('/appointment', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();

    // Create notification for doctors
    const notification = new Notification({
      message: `New appointment submitted by ${appointment.firstname} ${appointment.surname}`,
      forUserType: 'Doctor',
    });
    await notification.save();

    res.status(200).json({ message: 'Appointment submitted and doctors notified.' });
  } catch (err) {
    console.error('Error in appointment:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get only today and future appointments
router.get('/upcoming', async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    const upcomingAppointments = await Appointment.find({
      appointmentDate: { $gte: today }
    }).sort({ appointmentDate: 1 });

    res.json(upcomingAppointments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch upcoming appointments" });
  }
});


// Get notifications for doctors
router.get('/notifications/doctor', async (req, res) => {
  try {
    const notifications = await Notification.find({ forUserType: 'Doctor' }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

// routes/appointments.js
router.get('/today', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const todaysAppointments = await Appointment.find({
      date: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    res.json(todaysAppointments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch today's appointments" });
  }
});

// Count of today's appointments
// Count of today's appointments
router.get('/today/count', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1); // Start of tomorrow

    // Count where appointmentDate is between today and tomorrow
    const count = await Appointment.countDocuments({
      appointmentDate: {
        $gte: today.toISOString(),
        $lt: tomorrow.toISOString(),
      },
    });

    res.json({ count });
  } catch (err) {
    console.error("Error counting today's appointments:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.put("/appointments/:id/confirm", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "Confirmed" },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // ✅ Create notification for patient
    await Notification.create({
      message: `Your appointment on ${appointment.appointmentDate} has been confirmed by the doctor.`,
      forUserType: "Patient",
      isRead: false
    });

    res.json({ message: "Appointment confirmed and patient notified", appointment });
  } catch (error) {
    console.error("Error confirming appointment:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get('/notifications/patient', async (req, res) => {
  try {
    const notifications = await Notification.find({ forUserType: 'Patient' }).sort({ createdAt: -1 });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch patient notifications' });
  }
});

// routes/appointments.js
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

module.exports = router;
