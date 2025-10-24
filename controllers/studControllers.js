const asyncHandler = require("express-async-handler");
const Student = require("../models/studModel");

const sendError = (message, status, next) => {
  const err = new Error();
  err.status = status;
  err.message = message;
  next(err);
};

const getStudents = asyncHandler(async (req, res, next) => {
  const students = await Student.find();
  res.status(200).json({
    message: "Get All Students!",
    body: students,
  });
});

const createStudents = asyncHandler(async (req, res, next) => {
  const { name, age, rollNo, fatherName, department, semester } = req.body;
  if (!name || !age || !rollNo || !fatherName || !department || !semester) {
    sendError("All Fields are mendatory", 401, next);
    return;
  }
  // checking if the user
  //  already exsists
  const available = await Student.findOne({ rollNo });
  if (available) {
    sendError("Roll No allready Exsists", 401, next);
    return;
  }
  // creating user here
  const createStud = await Student.create({
    name,
    age,
    rollNo,
    fatherName,
    department,
    semester,
    user_id: req.user.id,
  });

  res.status(200).json({
    message: "Student Created!",
    body: createStud,
  });
});

const getOneStudent = asyncHandler(async (req, res, next) => {
  const findStud = await Student.findById(req.params.id);
  if (!findStud) {
    sendError(`Studnet of ID: ${req.params.id}, Not Found!`, 401, next);
    return;
  }
  res.status(200).json({
    message: "Get one Student!",
    body: findStud,
  });
});

const updateOneStudent = asyncHandler(async (req, res, next) => {
  // checking if the user
  //  already exsists
  const available = await Student.findById(req.params.id);
  if (!available) {
    sendError("User Not Found", 401, next);
    return;
  }
  const body = req.body;
  body["user_id"] = req.user.id;
  const updateStud = await Student.findByIdAndUpdate(req.params.id, body, {
    new: true,
  });
  res.status(200).json({
    message: "update one Student!",
    body: updateStud,
  });
});

const deleteOneStudent = asyncHandler(async (req, res, next) => {
  const available = await Student.findById(req.params.id);
  if (!available) {
    sendError("User Not Found", 401, next);
    return;
  }
  const deleteStud = await Student.findByIdAndDelete(req.params.id);
  res.status(200).json({
    message: "Delete One Student!",
    user: req.user.id,

    body: deleteStud,
  });
});

module.exports = {
  getStudents,
  createStudents,
  getOneStudent,
  updateOneStudent,
  deleteOneStudent,
};
