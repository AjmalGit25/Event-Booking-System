import mongoose from "mongoose";

const connectDB = async () => {
  const DB_URI = process.env.MONGO_URI;

  if (!DB_URI) {
    throw new Error("MONGO_URI is missing in .env");
  }

  try {
    await mongoose.connect(DB_URI);
    console.log("MongoDB database connected successfully!");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

export default connectDB;