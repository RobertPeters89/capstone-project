import type { Exercise, WeekPlan, WeekDay } from "../types/types";
import { useEffect, useState } from "react";
import {
  replaceOrAddExerciseInList,
  removeExerciseFromList,
  changeExerciseValue,
} from "../edit/editExercise";
import {
  fetchWeekPlan,
  saveDayExercises,
  saveDayType,
} from "../api/weekplanApi";
import PlusMinusControl from "../components/PlusMinusControl";
import { WEEKDAY_NAMES } from "../constants/weekdayNames";
import { DAY_TYPES } from "../constants/dayTypes";
import { saveWorkout } from "../api/workoutsApi";
import { getDateOfWeekday, toDateString } from "../edit/weekDates";

export default function WeekPage() {
  const [weekPlan, setWeekPlan] = useState<WeekPlan | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [formWeekday, setFormWeekday] = useState<number | null>(null);
  const [formExercise, setFormExercise] = useState<number | null>(null);
  const [formName, setFormName] = useState("");
  const [formSets, setFormSets] = useState("3");
  const [formReps, setFormReps] = useState("10");
  const [formWeight, setFormWeight] = useState("0");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    async function loadWeekPlan() {
      const data = await fetchWeekPlan();

      if (data === null) {
        setErrorMessage("Week Plan could not be loaded.");
        return;
      }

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
    const savedPlan = await saveDayExercises(weekday, newExercises);

    if (savedPlan === null) {
      setSaveError("Exercises could not be saved");
      return;
    }

    setWeekPlan(savedPlan);
    setSaveError("");
  }

  async function changeDayType(weekday: number, name: string) {
    const savedPlan = await saveDayType(weekday, name);

    if (savedPlan === null) {
      setSaveError("Day type could not be saved");
      return;
    }

    setWeekPlan(savedPlan);
    setSaveError("");
  }

  async function saveTraining(day: WeekDay) {
    const date = toDateString(getDateOfWeekday(day.weekday));
    const savedWorkout = await saveWorkout(date, day.exercises);

    if (savedWorkout === null) {
      setSaveMessage("");
      setSaveError("Training could not be saved");
      return;
    }

    setSaveError("");
    setSaveMessage("Training saved");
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
    const newExercises: Exercise[] = replaceOrAddExerciseInList(
      day.exercises,
      formExercise,
      exercise,
    );

    saveExercises(day.weekday, newExercises);
    closeForm();
  }

  function deleteExercise(day: WeekDay, exerciseIndex: number) {
    const newExercises: Exercise[] = removeExerciseFromList(
      day.exercises,
      exerciseIndex,
    );

    closeForm();
    saveExercises(day.weekday, newExercises);
  }

  function changeValue(
    day: WeekDay,
    exerciseIndex: number,
    field: "sets" | "reps" | "weight",
    step: number,
  ) {
    const newExercises: Exercise[] = changeExerciseValue(
      day.exercises,
      exerciseIndex,
      field,
      step,
    );

    saveExercises(day.weekday, newExercises);
  }

  return (
    <main>
      <h1>Week Plan</h1>

      {saveError && <p>{saveError}</p>}
      {saveMessage && <p>{saveMessage}</p>}

      <section className="week">
        {currentDays.map((day) => (
          <article
            key={day.weekday}
            className={
              day.weekday === todayIndex ? "day-card today" : "day-card"
            }
          >
            <h2>{WEEKDAY_NAMES[day.weekday]}</h2>
            <p>{getDateOfWeekday(day.weekday).toLocaleDateString("de-DE")}</p>

            <select
              aria-label="Day type"
              value={day.name}
              onChange={(event) =>
                changeDayType(day.weekday, event.target.value)
              }
            >
              {DAY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <ul>
              {day.exercises.map((exercise, index) => (
                <li key={`${exercise.name}-${index}`}>
                  <strong>{exercise.name}</strong>

                  <PlusMinusControl
                    label="Sets"
                    value={String(exercise.sets)}
                    onDecrease={() => changeValue(day, index, "sets", -1)}
                    onIncrease={() => changeValue(day, index, "sets", 1)}
                  />
                  <PlusMinusControl
                    label="Reps"
                    value={String(exercise.reps)}
                    onDecrease={() => changeValue(day, index, "reps", -1)}
                    onIncrease={() => changeValue(day, index, "reps", 1)}
                  />
                  <PlusMinusControl
                    label="Weight"
                    value={`${exercise.weight} kg`}
                    onDecrease={() => changeValue(day, index, "weight", -0.5)}
                    onIncrease={() => changeValue(day, index, "weight", 0.5)}
                  />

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

            {day.exercises.length > 0 && (
              <button type="button" onClick={() => saveTraining(day)}>
                Save training
              </button>
            )}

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
