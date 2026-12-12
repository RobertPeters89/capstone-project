import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    sets: { type: Number, required: true, min: 0 },
    reps: { type: Number, required: true, min: 0 },
    weight: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const workoutSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  date: { type: String, required: true },
  exercises: { type: [exerciseSchema], default: [] },
});

workoutSchema.index({ userId: 1, date: 1 }, { unique: true });

export const Workout = mongoose.model("Workout", workoutSchema);
