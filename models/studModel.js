const mongoose = require("mongoose");

const studSchema = mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  name: {
    type: String,
    required: [true, "Name is Mendatory"],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Age is Mendatory"],
  },
  rollNo: {
    type: Number,
    required: [true, "Roll No is Mendatory"],
  },
  fatherName: {
    type: String,
    required: [true, "Father Name is Mendatory"],
    trim: true,
  },
  department: {
    type: String,
    required: [true, "Department Name Not Found!"],
    trim: true,
  },
  semester: {
    type: String,
    required: [true, "Department Name Not Found!"],
    trim: true,
  },
});

module.exports = mongoose.model("Student", studSchema);
