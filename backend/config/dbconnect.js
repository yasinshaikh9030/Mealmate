import mongoose from "mongoose";
import dotenv from "dotenv"; //load the env variables
dotenv.config();
const connectDB = () => {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log("Database connection failed:", err);
      process.exit(1);
    });
};
export default connectDB;
