import mongoose from "mongoose";
import { env } from "./env.ts";

export const connectDB = async () => {
  try {
    if (!env.DB_URL) {
      console.log("No MongoDB URL provided, skipping database connection");
      return;
    }
    await mongoose.connect(env.DB_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
