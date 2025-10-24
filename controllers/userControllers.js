const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const sendError = (message, status, next) => {
  const err = new Error();
  err.status = status;
  err.message = message;
  next(err);
};

const registerUser = asyncHandler(async (req, res, next) => {
  const { username, password, role } = req.body;
  if (!username || !password || !role) {
    sendError("All Fields are mendatory", 404, next);
    return;
  }
  // hashing the password here
  const hashedPass = await bcrypt.hash(password, 10);
  const user = await User.create({
    username,
    password: hashedPass,
    role,
  });
  res.status(200).json({
    message: "User created!",
    body: {
      username: user.username,
      role: user.role,
    },
  });
});
const loginUser = asyncHandler(async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    sendError("Username or password not found!", 400, next);
    return;
  }

  const user = await User.findOne({ username });
  if (!user) {
    sendError("User not found!", 404, next);
    return;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password); // Fixed comparison order

  if (isPasswordValid) {
    const authToken = jwt.sign(
      {
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
      },
      process.env.ACCESS_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "User Logged In",
      authToken: authToken,
    });
  } else {
    sendError("Invalid credentials!", 400, next);
  }
});

// Current User Record Here
const currentUser = asyncHandler(async (req, res, next) => {
  console.log("User Routes Loaded"); // Add this at the top of userRoutes.js
  if (!req.user) {
    sendError("No user Found!", 400, next);
    return;
  }
  res.status(200).json({
    message: "Current User",
    user: req.user,
  });
});

module.exports = { registerUser, loginUser, currentUser };
