const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Plain text (NOT recommended for production)
  userType: {
    type: String,
    enum: ["doctor", "patient"],
    required: true,
  },
});

module.exports = mongoose.model("User", userSchema);
