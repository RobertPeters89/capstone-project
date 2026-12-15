export type Exercise = {
  name: string;
  sets: number;
  reps: number;
  weight: number;
};

export type WeekDay = {
  weekday: number;
  name: string;
  isRestDay: boolean;
  exercises: Exercise[];
};

export type WeekPlan = {
  userId: string;
  days: WeekDay[];
};

export type Workout = {
  _id: string;
  userId: string;
  date: string;
  exercises: Exercise[];
};

export type PlusMinusControlProps = {
  label: string;
  value: string;
  onDecrease: () => void;
  onIncrease: () => void;
};
