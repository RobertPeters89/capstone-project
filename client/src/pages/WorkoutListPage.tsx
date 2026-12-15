import { useState, useEffect } from "react";
import { fetchWorkouts, deleteWorkout } from "../api/workoutsApi";
import type { Workout } from "../types/types";
import { getWeekdayName } from "../edit/weekDates";

export default function WorkoutListPage() {
  const [workouts, setWorkouts] = useState<Workout[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [workoutToDelete, setWorkoutToDelete] = useState<Workout | null>(null);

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

  const handleDeleteWorkout = async () => {
    if (workoutToDelete === null) {
      return;
    }

    const deleted = await deleteWorkout(workoutToDelete._id);

    if (!deleted) {
      window.alert("Workout could not be deleted.");
      return;
    }

    setWorkouts(
      workouts.filter((workout) => workout._id !== workoutToDelete._id),
    );
    setWorkoutToDelete(null);
  };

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
          <button type="button" onClick={() => setWorkoutToDelete(workout)}>
            Delete
          </button>
        </section>
      ))}
      {workoutToDelete && (
        <dialog open className="confirm-dialog">
          <p>
            Delete workout from {getWeekdayName(workoutToDelete.date)},{" "}
            {workoutToDelete.date}?
          </p>
          <button type="button" onClick={() => setWorkoutToDelete(null)}>
            Cancel
          </button>
          <button type="button" onClick={handleDeleteWorkout}>
            Delete
          </button>
        </dialog>
      )}
    </div>
  );
}
