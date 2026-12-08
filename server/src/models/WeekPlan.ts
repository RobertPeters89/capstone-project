import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
  {
    name: String,
    sets: Number,
    reps: Number,
    weight: Number,
  },
  { _id: false },
);

const daySchema = new mongoose.Schema(
  {
    weekday: { type: Number, required: true, min: 0, max: 6 },
    name: { type: String, default: ""},
    isRestDay: { type: Boolean, default: false },
    exercises: { type: [exerciseSchema], default: [] },
  },
  { _id: false },
);

const weekPlanSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  days: [daySchema],
});

export const WeekPlan = mongoose.model("WeekPlan", weekPlanSchema);
