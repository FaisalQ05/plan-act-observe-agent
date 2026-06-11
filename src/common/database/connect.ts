import mongoose from "mongoose";
import { env } from "src/config";

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = env.DATABASE_URL;
    console.log("🚀 MongoDB URI:", mongoUri);

    if (!mongoUri) {
      throw new Error("MONGODB_URI is not defined");
    }

    await mongoose.connect(mongoUri);

    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
};
