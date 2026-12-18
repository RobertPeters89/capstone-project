import type { Exercise, Workout } from "../types/types";

export async function saveWorkout(date: string, exercises: Exercise[]) {
  const response = await fetch("/api/workouts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date, exercises }),
  });

  if (response.status === 409) {
    return { workout: null, alreadyExists: true };
  }

  if (!response.ok) {
    return { workout: null, alreadyExists: false };
  }

  const savedWorkout: Workout = await response.json();
  return { workout: savedWorkout, alreadyExists: false };
}

export async function fetchWorkouts() {
  const response = await fetch("/api/workouts");

  if (!response.ok) {
    return null;
  }

  const workouts: Workout[] = await response.json();
  return workouts;
}

export async function deleteWorkout(id: string) {
  const response = await fetch(`/api/workouts/${id}`, {
    method: "DELETE",
  });

  return response.ok;
}

export async function updateWorkout(id: string, exercises: Exercise[]) {
  const response = await fetch(`/api/workouts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ exercises }),
  });

  if (!response.ok) {
    return null;
  }

  const updatedWorkout: Workout = await response.json();
  return updatedWorkout;
}
