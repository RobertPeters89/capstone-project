import type { Exercise, WeekPlan } from "../types/types";

export async function fetchWeekPlan() {
  const response = await fetch("/api/weekplan");

  if (!response.ok) {
    return null;
  }

  const weekPlan: WeekPlan = await response.json();
  return weekPlan;
}

export async function saveDayExercises(weekday: number, exercises: Exercise[]) {
  const response = await fetch(`/api/weekplan/days/${weekday}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ exercises }),
  });

  if (!response.ok) {
    return null;
  }

  const savedPlan: WeekPlan = await response.json();
  return savedPlan;
}

export async function saveDayType(weekday: number, name: string) {
  const response = await fetch(`/api/weekplan/days/${weekday}/type`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    return null;
  }

  const savedPlan: WeekPlan = await response.json();
  return savedPlan;
}