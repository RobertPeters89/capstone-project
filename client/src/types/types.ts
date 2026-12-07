export type WeekDay = {
    weekday: number;
    name: string;
    isRestDay: boolean;
    exercises: string[];
};

export type WeekPlan = {
    userId: string;
    days: WeekDay[];
}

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
    days: WeekDay[]
}