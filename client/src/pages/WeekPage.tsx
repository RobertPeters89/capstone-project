import type { WeekPlan } from "../types/types";
import { useEffect, useState } from "react";

const WEEKDAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function WeekPage() {
  const [weekPlan, setWeekPlan] = useState<WeekPlan | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadWeekPlan() {
      const response = await fetch("/api/weekplan");

      if (!response.ok) {
        setErrorMessage("Week Plan could not be loaded.");
        return;
      }

      const data: WeekPlan = await response.json();
      setWeekPlan(data);
    }

    loadWeekPlan();
  }, []);

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  if (!weekPlan) {
    return <p>Loading...</p>;
  }

  const todayIndex = (new Date().getDay() + 6) % 7;

  return (
    <main>
      <h1>Week Plan</h1>

      <section className="week">
        {weekPlan.days.map((day) => (
          <article
            key={day.weekday}
            className={
              day.weekday === todayIndex ? "day-card today" : "day-card"
            }
          >
            <h2>{WEEKDAY_NAMES[day.weekday]}</h2>
            <p>{day.isRestDay ? "Rest Day" : day.name}</p>

            <ul>
              {day.exercises.map((exercise) => (
                <li key={exercise.name}>
                  {exercise.name} - Sets: {exercise.sets} - Reps: {exercise.reps} -{" "}
                  Weight: {exercise.weight} kg
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
