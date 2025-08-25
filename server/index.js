require("dotenv").config();
console.log("JWT_SECRET is:", process.env.JWT_SECRET);
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Appointment = require('./models/Appointment');
const Notification = require('./models/Notification');
const User = require('./models/User');
const app = express();

const mongoURI = 'mongodb://localhost:27017/appointmentsdb';
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ✅ Auth routes
app.use("/", require("./routes/auth"));

// ✅ Notification routes 
app.use("/", require("./routes/notificationRoutes"));


// Test route
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Appointments API
app.get('/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch appointments', details: err.message });
  }
});

app.post('/appointments', async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();

    // ✅ Create ONE notification for all doctors
    await Notification.create({
      message: `New appointment booked by ${appointment.firstname} ${appointment.surname} on ${appointment.appointmentDate}`,
      forUserType: 'Doctor', // <-- this is key
      isRead: false
    });

    res.json({ message: 'Appointment saved. Notification created.', data: appointment });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save appointment', details: err.message });
  }
});

// GET: Count of doctor notifications
app.get('/notifications/count', async (req, res) => {
  try {
    const count = await Notification.countDocuments({ forUserType: 'Doctor' });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to count notifications' });
  }
});

// Clear all notifications (or mark as read)
app.post('/notifications/mark-read', async (req, res) => {
  try {
    await Notification.updateMany({}, { $set: { read: true } });
    res.json({ success: true, message: "All notifications marked as read" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Appointment routes
const appointmentRoutes = require('./routes/appointmentRoutes');
app.use('/', appointmentRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
