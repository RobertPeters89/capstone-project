import mongoose from "mongoose";

export async function connectDatabase() {
  const databaseUrl = process.env.MONGODB_URI;

  if (!databaseUrl) {
    throw new Error("MONGODB_URI is not set");
  }

  await mongoose.connect(databaseUrl);
  console.log("Connected with MongoDB");
}