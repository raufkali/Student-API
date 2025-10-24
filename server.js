const express = require("express");
const dotenv = require("dotenv").config();
const errorHandler = require("./middlewares/errorHandler");
const connectDB = require("./config/db-connection");
const app = express();
const port = process.env.PORT || 3001;

// connecting to dataBase here
connectDB();

// middlewares here
app.use(express.json());
app.use("/api/management", require("./routes/userRoutes.js"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/staff", require("./routes/staffRoutes.js"));

// ErrorHandling here
app.use((req, res, next) => {
  const err = new Error();
  err.message = "Route Not Found!";
  err.status = 404;
  next(err);
});
app.use(errorHandler);

// Server here
app.listen(port, () => {
  console.log("[+] Server Started on PORT: ", port);
});
