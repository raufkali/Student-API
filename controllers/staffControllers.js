const asyncHandler = require("express-async-handler");
const Teacher = require("../models/staffModel");

// error Handling here
const sendError = (message, status, next) => {
  const err = new Error();
  err.status = status;
  err.message = message;
  next(err);
};

// Get Teachers Here
const getStaff = asyncHandler(async (req, res, next) => {
  const teachers = await Teacher.find();
  res.status(200).json({
    message: "Get All Teachers!",
    body: teachers,
  });
});

// Create Teachers Here
const createStaff = asyncHandler(async (req, res, next) => {
  const { name, age, subject, department } = req.body;
  if (!name || !age || !subject || !department) {
    sendError("All Fields are mendatory", 404, next);
    return;
  }
  // creating Teacher here
  const createStaff = await Teacher.create({
    name,
    age,
    subject,
    department,
  });

  res.status(200).json({
    message: "Teacher Created!",
    body: createStaff,
  });
});

// Getting one Teacher Here
const getOneStaff = asyncHandler(async (req, res, next) => {
  const findStaff = await Teacher.findById(req.params.id);
  if (!findStaff) {
    sendError(`Teacher of ID: ${req.params.id}, Not Found!`, 404, next);
    return;
  }
  res.status(200).json({
    message: "Get one Teacher!",
    body: findStaff,
  });
});

// Updating Teacher record here
const updateOneStaff = asyncHandler(async (req, res, next) => {
  // checking if the Teacher already exsists
  const available = await Teacher.findById(req.params.id);
  if (!available) {
    sendError("Teacher Not Found", 404, next);
    return;
  }
  const updateStaff = await Teacher.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.status(200).json({
    message: "update one Teacher!",
    body: updateStaff,
  });
});

// Deleting Teacher here
const deleteOneStaff = asyncHandler(async (req, res, next) => {
  const available = await Teacher.findById(req.params.id);
  if (!available) {
    sendError("Teacher Not Found", 404, next);
    return;
  }
  const deleteStaff = await Teacher.findByIdAndDelete(req.params.id);
  res.status(200).json({
    message: "Delete One Teacher!",
    body: deleteStaff,
  });
});

module.exports = {
  getStaff,
  createStaff,
  getOneStaff,
  updateOneStaff,
  deleteOneStaff,
};
