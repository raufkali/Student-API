const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log(
      `[+] Data Base Connected Successfully!; HOST: ${connect.connection.host}; NAME: ${connect.connection.name}`
    );
  } catch (err) {
    console.log("[-] Can't Connect Database");
    console.error(err);
  }
};
module.exports = connectDB;
