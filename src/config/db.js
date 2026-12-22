const mongoose = require("mongoose");
const ApiError = require('../../utils/ApiError')

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ShoppingCart0",
    );
    console.log("connect to DB...");
  } catch (error) {
   throw new ApiError(`Database connection failed: ${error.message}`, 500)
  }
};

module.exports = connectDB;
