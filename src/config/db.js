// database connection or configuration settings

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DATABASE);
    console.log(`mongoDB connected succesfully✅: ${conn.connection.host}`);
  } catch (error) {
    console.error("mongoDB connectiion fail(⭕) :", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
