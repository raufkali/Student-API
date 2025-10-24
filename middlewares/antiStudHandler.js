const asyncHandler = require("express-async-handler");

const studAuth = asyncHandler(async (req, res, next) => {
  const role = req.user.role;
  if (role == "student") {
    const err = new Error();
    err.status = 401;
    err.message = "Students are un-authorized!";
    next(err);
    return;
  }
  next();
});

module.exports = studAuth;
