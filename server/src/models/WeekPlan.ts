import mongoose from "mongoose";

const daySchema = new mongoose.Schema(
  {
    weekday: { type: Number, required: true, min: 0, max: 6 },
    name: { type: String, required: true, unique: true },
    isRestDay: { type: Boolean, default: false },
    exercises: { type: [String], default: [] },
  },
  { _id: false },
);

const weekPlanSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  days: [daySchema],
});

export const WeekPlan = mongoose.model("WeekPlan", weekPlanSchema);
