const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  let message = err.message;

  switch (status) {
    case 404:
      message = "Router Not Found! ";
      break;
    case 400:
      message = "Bad Request";
      break;
    case 401:
      message = "Unauthorized";
      break;
    case 403:
      message = "Forbidden";
      break;
    case 500:
      message = "Internel Server Error!";
      break;
    default:
      message = "ERROR!";
      break;
  }
  const stack = err.stack;
  res.status(status).json({
    message: "ERROR!",
    status,
    message,
    stack,
  });
  next();
};
module.exports = errorHandler;
