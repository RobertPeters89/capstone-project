import { Router } from "express";
import { WeekPlan } from "../models/WeekPlan.js";
import type { ExerciseInput, WeekDayInput } from "../types/types.js";

export const weekplanRouter = Router();

function createExercise(name: string) {
  return { name, sets: 3, reps: 10, weight: 5 };
}

function isValidExercise(exercise: ExerciseInput) {
  if (typeof exercise.name !== "string" || exercise.name.trim() === "") {
    return false;
  }

  if (!Number.isInteger(exercise.sets) || exercise.sets < 1) {
    return false;
  }

  if (!Number.isInteger(exercise.reps) || exercise.reps < 1) {
    return false;
  }

  if (typeof exercise.weight !== "number" || exercise.weight < 0) {
    return false;
  }

  return true;
}

function isValidWeekPlan(sentDays: WeekDayInput[]) {
  if (!Array.isArray(sentDays) || sentDays.length !== 7) {
    return false;
  }

  for (let index = 0; index < 7; index++) {
    const day = sentDays[index];

    if (day.weekday !== index) {
      return false;
    }
    if (typeof day.name !== "string" || typeof day.isRestDay !== "boolean") {
      return false;
    }
    if (!Array.isArray(day.exercises)) {
      return false;
    }
    for (const exercise of day.exercises) {
      if (!isValidExercise(exercise)) {
        return false;
      }
    }
  }

  return true;
}

function createEmptyDays() {
  const days = [];

  for (let weekday = 0; weekday < 7; weekday++) {
    days.push({ weekday, name: "", isRestDay: false, exercises: [] });
  }

  return days;
}

const DEFAULT_DAYS = [
  {
    weekday: 0,
    name: "Push Day",
    isRestDay: false,
    exercises: [
      createExercise("Bench Press"),
      createExercise("Overhead Shoulder Press"),
      createExercise("Chest Flyes"),
      createExercise("Cable Lateral Raises"),
    ],
  },
  { weekday: 1, name: "Rest Day", isRestDay: true, exercises: [] },
  {
    weekday: 2,
    name: "Pull Day",
    isRestDay: false,
    exercises: [
      createExercise("Cable Rows"),
      createExercise("Face Pulls"),
      createExercise("Pull Ups"),
      createExercise("Lat Pulldown"),
    ],
  },
  { weekday: 3, name: "Rest Day", isRestDay: true, exercises: [] },
  {
    weekday: 4,
    name: "Arm Day",
    isRestDay: false,
    exercises: [
      createExercise("Cable Triceps Extensions"),
      createExercise("Dumbbell Curls"),
      createExercise("Dumbbell Hammer Curls"),
    ],
  },
  {
    weekday: 5,
    name: "Leg Day",
    isRestDay: false,
    exercises: [
      createExercise("Squats"),
      createExercise("Leg Press"),
      createExercise("Calf Raises"),
      createExercise("Leg Curl"),
    ],
  },
  { weekday: 6, name: "Rest Day", isRestDay: true, exercises: [] },
];

weekplanRouter.get("/api/weekplan", async (request, response) => {
  const userId = request.user!.id;
  let weekPlan = await WeekPlan.findOne({ userId });

  if (weekPlan === null) {
    weekPlan = await WeekPlan.create({ userId, days: DEFAULT_DAYS });
  }

  response.json(weekPlan);
});

weekplanRouter.put("/api/weekplan", async (request, response) => {
  const userId = request.user!.id;
  const sentDays: WeekDayInput[] = request.body.days;

  if (!isValidWeekPlan(sentDays)) {
    response.status(400).json({ error: "Invalid week plan" });
    return;
  }

  const weekPlan = await WeekPlan.findOneAndUpdate(
    { userId },
    { days: sentDays },
    { new: true },
  );

  if (weekPlan === null) {
    response.status(404).json({ error: "Week plan not found" });
    return;
  }

  response.json(weekPlan);
});

weekplanRouter.post("/api/weekplan/empty", async (request, response) => {
  const userId = request.user!.id;
  const weekPlan = await WeekPlan.findOneAndUpdate(
    { userId },
    { days: createEmptyDays() },
    { new: true, upsert: true },
  );

  response.json(weekPlan);
});
