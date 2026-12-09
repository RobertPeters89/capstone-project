function createExercise(name: string) {
  return { name, sets: 3, reps: 10, weight: 5 };
}

export const DEFAULT_DAYS = [
  {
    weekday: 0,
    name: "Push Day",
    isRestDay: false,
    exercises: [
      createExercise("Bench Press"),
      createExercise("Overhead Shoulder Press"),
      createExercise("Chest Flyes"),
      createExercise("Cable Lateral Raises"),
    ],
  },
  { weekday: 1, name: "Rest Day", isRestDay: true, exercises: [] },
  {
    weekday: 2,
    name: "Pull Day",
    isRestDay: false,
    exercises: [
      createExercise("Cable Rows"),
      createExercise("Face Pulls"),
      createExercise("Pull Ups"),
      createExercise("Lat Pulldown"),
    ],
  },
  { weekday: 3, name: "Rest Day", isRestDay: true, exercises: [] },
  {
    weekday: 4,
    name: "Arm Day",
    isRestDay: false,
    exercises: [
      createExercise("Cable Triceps Extensions"),
      createExercise("Dumbbell Curls"),
      createExercise("Dumbbell Hammer Curls"),
    ],
  },
  {
    weekday: 5,
    name: "Leg Day",
    isRestDay: false,
    exercises: [
      createExercise("Squats"),
      createExercise("Leg Press"),
      createExercise("Calf Raises"),
      createExercise("Leg Curl"),
    ],
  },
  { weekday: 6, name: "Rest Day", isRestDay: true, exercises: [] },
];
