const mongoose = require("mongoose");

const teacherSchema = mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is Mendatory"],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, "Age is Mendatory"],
  },
  subject: {
    type: String,
    required: [true, "Subject is Mendatory"],
  },
  department: {
    type: String,
    required: [true, "Department Name Not Found!"],
    trim: true,
  },
});

module.exports = mongoose.model("Teacher", teacherSchema);
