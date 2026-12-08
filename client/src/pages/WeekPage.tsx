import type { Exercise, WeekPlan, WeekDay } from "../types/types";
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
  const [saveError, setSaveError] = useState("");
  const [formWeekday, setFormWeekday] = useState<number | null>(null);
  const [formExercise, setFormExercise] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formSets, setFormSets] = useState("3");
  const [formReps, setFormReps] = useState("10");
  const [formWeight, setFormWeight] = useState("0");
  const [formError, setFormError] = useState("");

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
  const currentDays = weekPlan.days;

  async function saveExercises(weekday: number, newExercises: Exercise[]) {
    const response = await fetch(`/api/weekplan/days/${weekday}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exercises: newExercises }),
    });

    if (!response.ok) {
      setSaveError("Exercises could not be saved");
      return;
    }

    const savedPlan: WeekPlan = await response.json();
    setWeekPlan(savedPlan);
    setSaveError("");
  }

  function closeForm() {
    setFormWeekday(null);
    setFormExercise(null);
    setFormError("");
  }

  function openAddForm(day: WeekDay) {
    setFormWeekday(day.weekday);
    setFormExercise(null);
    setFormName("");
    setFormSets("3");
    setFormReps("10");
    setFormWeight("0");
    setFormError("");
  }

    function openEditForm(day: WeekDay, exerciseIndex: number) {
    const exercise = day.exercises[exerciseIndex];

    setFormWeekday(day.weekday);
    setFormExercise(exerciseIndex);
    setFormName(exercise.name);
    setFormSets(String(exercise.sets));
    setFormReps(String(exercise.reps));
    setFormWeight(String(exercise.weight));
    setFormError("");
  }

  function saveForm(day: WeekDay) {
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
    const newExercises: Exercise[] = [];

    for (
      let exerciseIndex = 0;
      exerciseIndex < day.exercises.length;
      exerciseIndex++
    ) {
      if (exerciseIndex === formExercise) {
        newExercises.push(exercise);
      } else {
        newExercises.push(day.exercises[exerciseIndex]);
      }
    }

    if (formExercise === null) {
      newExercises.push(exercise);
    }

    saveExercises(day.weekday, newExercises);
    closeForm();
  }

  function deleteExercise(day: WeekDay, exerciseIndex: number) {
    const newExercises: Exercise[] = [];

    for (let deleteIndex = 0; deleteIndex < day.exercises.length; deleteIndex++) {
      if (deleteIndex !== exerciseIndex) {
        newExercises.push(day.exercises[deleteIndex]);
      }
    }

    closeForm();
    saveExercises(day.weekday, newExercises);
  }

  function changeValue(
    day: WeekDay,
    exerciseIndex: number,
    field: "sets" | "reps" | "weight",
    step: number,
  ) {
    const newExercises: Exercise[] = [];

    for (let changevalueIndex = 0; changevalueIndex < day.exercises.length; changevalueIndex++) {
      const exercise = day.exercises[changevalueIndex];

      if (changevalueIndex === exerciseIndex) {
        let newValue = exercise[field] + step;

        const minimum = field === "weight" ? 0 : 1;
        if (newValue < minimum) {
          newValue = minimum;
        }

        newValue = Math.round(newValue * 10) / 10;

        const changedExercise: Exercise = {
          name: exercise.name,
          sets: exercise.sets,
          reps: exercise.reps,
          weight: exercise.weight,
        };
        changedExercise[field] = newValue;

        newExercises.push(changedExercise);
      } else {
        newExercises.push(exercise);
      }
    }

    saveExercises(day.weekday, newExercises);
  }

  return (
    <main>
      <h1>Week Plan</h1>

      {saveError && <p>{saveError}</p>}

      <section className="week">
        {currentDays.map((day) => (
          <article
            key={day.weekday}
            className={
              day.weekday === todayIndex ? "day-card today" : "day-card"
            }
          >
            <h2>{WEEKDAY_NAMES[day.weekday]}</h2>
            <p>{day.isRestDay ? "Rest Day" : day.name}</p>

            <ul>
              {day.exercises.map((exercise, index) => (
                <li key={`${exercise.name}-${index}`}>
                  <strong>{exercise.name}</strong>

                  <div>
                    Sets:
                    <button
                      type="button"
                      onClick={() => changeValue(day, index, "sets", -1)}
                    >
                      -
                    </button>
                    {exercise.sets}
                    <button
                      type="button"
                      onClick={() => changeValue(day, index, "sets", 1)}
                    >
                      +
                    </button>
                  </div>

                  <div>
                    Reps:
                    <button
                      type="button"
                      onClick={() => changeValue(day, index, "reps", -1)}
                    >
                      -
                    </button>
                    {exercise.reps}
                    <button
                      type="button"
                      onClick={() => changeValue(day, index, "reps", 1)}
                    >
                      +
                    </button>
                  </div>

                  <div>
                    Weight:
                    <button
                      type="button"
                      onClick={() => changeValue(day, index, "weight", -2.5)}
                    >
                      -
                    </button>
                    {exercise.weight} kg
                    <button
                      type="button"
                      onClick={() => changeValue(day, index, "weight", 2.5)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEditForm(day, index)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteExercise(day, index)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>

            {formWeekday === day.weekday ? (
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
                    value={formSets}
                    onChange={(event) => setFormSets(event.target.value)}
                  />
                </label>

                <label>
                  Reps
                  <input
                    type="number"
                    value={formReps}
                    onChange={(event) => setFormReps(event.target.value)}
                  />
                </label>

                <label>
                  Weight (kg)
                  <input
                    type="number"
                    step="0.5"
                    value={formWeight}
                    onChange={(event) => setFormWeight(event.target.value)}
                  />
                </label>

                {formError && <p>{formError}</p>}

                <button type="button" onClick={() => saveForm(day)}>
                  Save
                </button>
                <button type="button" onClick={closeForm}>
                  Cancel
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => openAddForm(day)}>
                Add exercise
              </button>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
