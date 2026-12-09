import type { Exercise } from "../types/types";

// Übung hinzufügen (exerciseIndex = null) oder an einer Stelle ersetzen
export function putExerciseInList(
  exercises: Exercise[],
  exerciseIndex: number | null,
  exercise: Exercise,
) {
  const newExercises: Exercise[] = [];

  for (let index = 0; index < exercises.length; index++) {
    if (index === exerciseIndex) {
      newExercises.push(exercise);
    } else {
      newExercises.push(exercises[index]);
    }
  }

  if (exerciseIndex === null) {
    newExercises.push(exercise);
  }

  return newExercises;
}

// Liste ohne die Übung an der Stelle exerciseIndex
export function removeExerciseFromList(
  exercises: Exercise[],
  exerciseIndex: number,
) {
  const newExercises: Exercise[] = [];

  for (let index = 0; index < exercises.length; index++) {
    if (index !== exerciseIndex) {
      newExercises.push(exercises[index]);
    }
  }

  return newExercises;
}

// Sets, Reps oder Weight einer Übung um step ändern (nie unter das Minimum)
export function changeExerciseValue(
  exercises: Exercise[],
  exerciseIndex: number,
  field: "sets" | "reps" | "weight",
  step: number,
) {
  const newExercises: Exercise[] = [];

  for (let index = 0; index < exercises.length; index++) {
    const exercise = exercises[index];

    if (index === exerciseIndex) {
      let newValue = exercise[field] + step;

      const minimum = field === "weight" ? 0 : 1;
      if (newValue < minimum) {
        newValue = minimum;
      }

      // auf eine Nachkommastelle runden, damit 2.5 + 2.5 nicht 5.000000001 wird
      newValue = Math.round(newValue * 10) / 10;

      newExercises.push({ ...exercise, [field]: newValue });
    } else {
      newExercises.push(exercise);
    }
  }

  return newExercises;
}