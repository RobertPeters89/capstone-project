import type { ExerciseInput } from "../types/types.js";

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

export function areValidExercises(exercises: ExerciseInput[]) {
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
