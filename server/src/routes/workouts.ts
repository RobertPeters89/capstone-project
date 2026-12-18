import { Router } from "express";
import { Workout } from "../models/Workout.js";
import { areValidExercises } from "../validation/exercises.js";
import type { ExerciseInput } from "../types/types.js";

export const workoutRouter = Router();

workoutRouter.post("/api/workouts", async (request, response) => {
  const userId = request.user!.id;
  const date: string = request.body?.date;
  const exercises: ExerciseInput[] = request.body?.exercises;

  const dateIsValid =
    typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date);

  if (!dateIsValid) {
    response.status(400).json({ error: "Invalid date" });
    return;
  }

  if (!areValidExercises(exercises)) {
    response.status(400).json({ error: "Invalid exercises" });
    return;
  }

  if (exercises.length === 0) {
    response.status(400).json({ error: "At least one exercise is needed" });
    return;
  }

  const existingWorkout = await Workout.findOne({ userId, date });

  if (existingWorkout) {
    response
      .status(409)
      .json({ error: "A training for this date already exists" });
    return;
  }

  const workout = await Workout.create({ userId, date, exercises });

  response.status(201).json(workout);
});

workoutRouter.get("/api/workouts", async (request, response) => {
  const userId = request.user!.id;
  const workouts = await Workout.find({ userId }).sort({ date: -1 });

  response.json(workouts);
});

workoutRouter.put("/api/workouts/:id", async (request, response) => {
  const userId = request.user!.id;
  const id = request.params.id;
  const exercises: ExerciseInput[] = request.body?.exercises;

  if (!areValidExercises(exercises)) {
    response.status(400).json({ error: "Invalid exercises" });
    return;
  }

  if (exercises.length === 0) {
    response.status(400).json({ error: "At least one exercise is needed" });
    return;
  }

  const updatedWorkout = await Workout.findOneAndUpdate(
    { _id: id, userId },
    { exercises },
    { returnDocument: "after" },
  );

  if (!updatedWorkout) {
    response.status(404).json({ error: "Workout not found" });
    return;
  }

  response.json(updatedWorkout);
});

workoutRouter.delete("/api/workouts/:id", async (request, response) => {
  const userId = request.user!.id;
  const id = request.params.id;

  const deletedWorkout = await Workout.findOneAndDelete({ _id: id, userId });

  if (!deletedWorkout) {
    response.status(404).json({ error: "Workout not found" });
    return;
  }

  response.status(204).send();
});
