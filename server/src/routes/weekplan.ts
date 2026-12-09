import { Router } from "express";
import { WeekPlan } from "../models/WeekPlan.js";
import { DEFAULT_DAYS } from "../config/defaultWeekPlan.js";
import { areValidExercises } from "../validation/exercises.js";
import type { ExerciseInput } from "../types/types.js";

export const weekplanRouter = Router();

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
