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