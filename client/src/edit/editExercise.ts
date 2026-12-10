import type { Exercise } from "../types/types";

export function replaceOrAddExerciseInList(
  exercises: Exercise[],
  exerciseIndex: number | null,
  exercise: Exercise,
) {
  if (exerciseIndex === null) {
    return [...exercises, exercise];
  }

  return exercises.map((currentExercise, index) => {
    if (index === exerciseIndex) {
      return exercise;
    }

    return currentExercise;
  });
}

export function removeExerciseFromList(
  exercises: Exercise[],
  exerciseIndex: number,
) {
  return exercises.filter((_exercise, index) => {
    return index !== exerciseIndex;
  });
}

export function changeExerciseValue(
  exercises: Exercise[],
  exerciseIndex: number,
  field: "sets" | "reps" | "weight",
  step: number,
) {
  return exercises.map((exercise, index) => {
    if (index === exerciseIndex) {
      let newValue = exercise[field] + step;

      if (field === "weight" && newValue < 0) {
        newValue = 0;
      }

      if (field !== "weight" && newValue < 1) {
        newValue = 1;
      }

      newValue = Math.round(newValue * 10) / 10;

      return {
        ...exercise,
        [field]: newValue,
      };
    }

    return exercise;
  });
}