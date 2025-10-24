const jwt = require("jsonwebtoken");
const asyncHandler = require("express-async-handler");

const authToken = asyncHandler(async (req, res, next) => {
  let token;

  let header = req.headers.authorization;
  if (header && header.startsWith("Bearer")) {
    token = header.split(" ")[1];
    jwt.verify(token, process.env.ACCESS_SECRET, (err, decode) => {
      if (err) {
        err.status = 401;
        err.message = "AuthToken is Invalid";
        next(err);
        return;
      }
      req.user = decode.user;
      next();
    });
  } else {
    const err = new Error();
    err.status = 400;
    err.message = "Can't find the AuthToken";
    next(err);
    return;
  }
});

module.exports = authToken;
