const {default: mongoose} = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, );
    console.log("mongodb connected");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
     // Exit the process with an error code
  }
};

module.exports = connectDB;