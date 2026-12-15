import { WEEKDAY_NAMES } from "../constants/weekdayNames";

export function getDateOfWeekday(weekday: number) {
  const today = new Date();
  const todayIndex = (today.getDay() + 6) % 7;
  const date = new Date(today);

  date.setDate(today.getDate() - todayIndex + weekday);
  return date;
}

export function toDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getWeekdayName(dateString: string) {
  const date = new Date(`${dateString}T00:00:00`);
  const weekday = (date.getDay() + 6) % 7;

  return WEEKDAY_NAMES[weekday];
}
