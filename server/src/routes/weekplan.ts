import { Router } from "express";
import { WeekPlan } from "../models/WeekPlan.js";
import type { ExerciseInput } from "../types/types.js";

export const weekplanRouter = Router();

function createExercise(name: string) {
  return { name, sets: 3, reps: 10, weight: 5 };
}

function isValidExercise(exercise: ExerciseInput | null) {
  if (exercise === null || typeof exercise !== "object") {
    return false;
  }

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

function areValidExercises(exercises: ExerciseInput[]) {
  if (!Array.isArray(exercises)) {
    return false;
  }

  for (const exercise of exercises) {
    if (!isValidExercise(exercise)) {
      return false;
    }
  }

  return true;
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
  const weekPlan = await WeekPlan.findOneAndUpdate(
    { userId },
    { $setOnInsert: { days: DEFAULT_DAYS } },
    { upsert: true, returnDocument: "after" },
  );

  response.json(weekPlan);
});

weekplanRouter.put("/api/weekplan/days/:weekday", async (request, response) => {
  const userId = request.user!.id;
  const weekday = Number(request.params.weekday);
  const exercises: ExerciseInput[] = request.body?.exercises;

  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6) {
    response.status(400).json({ error: "Invalid weekday" });
    return;
  }

  if (!areValidExercises(exercises)) {
    response.status(400).json({ error: "Invalid exercises" });
    return;
  }

  const weekPlan = await WeekPlan.findOne({ userId });

  if (weekPlan === null) {
    response.status(404).json({ error: "Week Plan not found" });
    return;
  }

  const day = weekPlan.days.find((oneDay) => oneDay.weekday === weekday);

  if (day === undefined) {
    response.status(404).json({ error: "Day not found" });
    return;
  }

  day.set("exercises", exercises);
  await weekPlan.save();
  response.json(weekPlan);
});
