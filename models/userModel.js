const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: {
    type: String,
    trim: true,
    required: [true, "All Fields are mendatory"],
  },
  password: {
    type: String,
    required: [true, "All Fields are mendatory"],
  },
  role: {
    type: String,
    enum: ["student", "teacher", "principal"],
    default: "student",
  },
});

module.exports = mongoose.model("User", userSchema);
