import { useState, useEffect } from "react";
import { fetchWorkouts } from "../api/workoutsApi";
import type { Workout } from "../types/types";
import { getWeekdayName } from "../edit/weekDates";

export default function WorkoutListPage() {
  const [workouts, setWorkouts] = useState<Workout[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWorkouts() {
      const loadedWorkouts = await fetchWorkouts();
      setWorkouts(loadedWorkouts);
      setLoading(false);
    }

    loadWorkouts();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (workouts === null) {
    return <p>Workouts could not be loaded.</p>;
  }

  if (workouts.length === 0) {
    return <p>No workouts yet. Save your first training on the week plan!</p>;
  }

  return (
    <div>
      <h1>My Workouts</h1>
      {workouts.map((workout) => (
        <section key={workout._id}>
          <h2>
            {getWeekdayName(workout.date)}, {workout.date}
          </h2>
          <ul>
            {workout.exercises.map((exercise) => (
              <li key={exercise.name}>
                {exercise.name} {exercise.sets} x {exercise.reps} x{" "}
                {exercise.weight} kg
              </li>
            ))}
          </ul>
          <button type="button">Delete</button>
        </section>
      ))}
    </div>
  );
}
