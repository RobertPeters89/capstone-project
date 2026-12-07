import { Router } from "express";
import { WeekPlan } from "../models/WeekPlan.js";

export const weekplanRouter = Router();

const DEFAULT_DAYS = [
  {
    weekday: 0,
    name: "Push Day",
    isRestDay: false,
    exercises: [
      "Bench Press",
      "Overhead Shoulder Press",
      "Chest Flyes",
      "Cable Lateral Raises",
    ],
  },
  { weekday: 1, name: "Rest Day", isRestDay: true, exercises: [] },
  {
    weekday: 2,
    name: "Pull Day",
    isRestDay: false,
    exercises: ["Cable Rows", "Face Pulls", "Pull Ups", "Lat Pulldown"],
  },
  { weekday: 3, name: "Rest Day", isRestDay: true, exercises: [] },
  {
    weekday: 4,
    name: "Arm Day",
    isRestDay: false,
    exercises: [
      "Cable Triceps Extensions",
      "Dumbbell Curls",
      "Dumbbell Hammer Curls",
    ],
  },
  {
    weekday: 5,
    name: "Leg Day",
    isRestDay: false,
    exercises: ["Squats", "Leg Press", "Calf Raises", "Leg Curl"],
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
