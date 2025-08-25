const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  firstname: { type: String, required: true },
  surname: { type: String, required: true },
  mobile: { type: String, required: true },
  date: { type: String, required: true },
  month: { type: String, required: true },
  year: { type: String, required: true },
  gender: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  country: { type: String, required: true },
  appointmentType: { type: String, required: true },
  appointmentDate: { type: String, required: true },
  message: { type: String },
  prescription: { type: String }, // For file uploads, you may store a file path or URL
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);