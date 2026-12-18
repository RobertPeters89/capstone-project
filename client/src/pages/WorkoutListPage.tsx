import { useState, useEffect } from "react";
import {
  fetchWorkouts,
  deleteWorkout,
  updateWorkout,
} from "../api/workoutsApi";
import type { Exercise, Workout } from "../types/types";
import { getWeekdayName } from "../edit/weekDates";
import {
  replaceOrAddExerciseInList,
  removeExerciseFromList,
} from "../edit/editExercise";

export default function WorkoutListPage() {
  const [workouts, setWorkouts] = useState<Workout[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [workoutToDelete, setWorkoutToDelete] = useState<Workout | null>(null);
  const [formWorkoutId, setFormWorkoutId] = useState<string | null>(null);
  const [formExercise, setFormExercise] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formSets, setFormSets] = useState("");
  const [formReps, setFormReps] = useState("");
  const [formWeight, setFormWeight] = useState("");
  const [formError, setFormError] = useState("");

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

  const saveExercises = async (workout: Workout, newExercises: Exercise[]) => {
    const updatedWorkout = await updateWorkout(workout._id, newExercises);

    if (updatedWorkout === null) {
      setFormError("Workout could not be saved.");
      return false;
    }

    setWorkouts(
      workouts.map((currentWorkout) =>
        currentWorkout._id === workout._id ? updatedWorkout : currentWorkout,
      ),
    );
    return true;
  };

  function closeForm() {
    setFormWorkoutId(null);
    setFormExercise(null);
    setFormError("");
  }

  function openAddForm(workout: Workout) {
    setFormWorkoutId(workout._id);
    setFormExercise(null);
    setFormName("");
    setFormSets("");
    setFormReps("");
    setFormWeight("");
    setFormError("");
  }

  function openEditForm(workout: Workout, exerciseIndex: number) {
    const exercise = workout.exercises[exerciseIndex];

    setFormWorkoutId(workout._id);
    setFormExercise(exerciseIndex);
    setFormName(exercise.name);
    setFormSets(String(exercise.sets));
    setFormReps(String(exercise.reps));
    setFormWeight(String(exercise.weight));
    setFormError("");
  }

  const saveForm = async (workout: Workout) => {
    const name = formName.trim();
    const sets = Number(formSets);
    const reps = Number(formReps);
    const weight = Number(formWeight);

    if (name === "") {
      setFormError("Please enter a name.");
      return;
    }

    if (!Number.isInteger(sets) || sets < 1) {
      setFormError("Sets must be a whole number, at least 1.");
      return;
    }

    if (!Number.isInteger(reps) || reps < 1) {
      setFormError("Reps must be a whole number, at least 1.");
      return;
    }

    if (Number.isNaN(weight) || weight < 0) {
      setFormError("Weight must be a number, at least 0.");
      return;
    }

    const exercise: Exercise = { name, sets, reps, weight };
    const newExercises: Exercise[] = replaceOrAddExerciseInList(
      workout.exercises,
      formExercise,
      exercise,
    );

    const saved = await saveExercises(workout, newExercises);

    if (saved) {
      closeForm();
    }
  };

  const deleteExercise = async (workout: Workout, exerciseIndex: number) => {
    const newExercises: Exercise[] = removeExerciseFromList(
      workout.exercises,
      exerciseIndex,
    );

    closeForm();
    await saveExercises(workout, newExercises);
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
            {workout.exercises.map((exercise, index) => (
              <li key={`${exercise.name}-${index}`}>
                {exercise.name} {exercise.sets} x {exercise.reps} x{" "}
                {exercise.weight} kg
                <button
                  type="button"
                  onClick={() => openEditForm(workout, index)}
                >
                  Edit
                </button>
                {workout.exercises.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteExercise(workout, index)}
                  >
                    Delete
                  </button>
                )}
              </li>
            ))}
          </ul>

          {formWorkoutId === workout._id ? (
            <div>
              <input
                type="text"
                value={formName}
                placeholder="Exercise name"
                onChange={(event) => setFormName(event.target.value)}
              />

              <label>
                Sets
                <input
                  type="number"
                  min="1"
                  value={formSets}
                  onChange={(event) => setFormSets(event.target.value)}
                />
              </label>

              <label>
                Reps
                <input
                  type="number"
                  min="1"
                  value={formReps}
                  onChange={(event) => setFormReps(event.target.value)}
                />
              </label>

              <label>
                Weight (kg)
                <input
                  type="number"
                  min="0"
                  step="any"
                  inputMode="decimal"
                  value={formWeight}
                  onChange={(event) => setFormWeight(event.target.value)}
                />
              </label>

              {formError && <p>{formError}</p>}

              <button type="button" onClick={() => saveForm(workout)}>
                Save
              </button>
              <button type="button" onClick={closeForm}>
                Cancel
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => openAddForm(workout)}>
              Add exercise
            </button>
          )}

          <button type="button" onClick={() => setWorkoutToDelete(workout)}>
            Delete workout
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
