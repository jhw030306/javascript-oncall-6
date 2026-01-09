import { MonthLength, WEEKS } from "./monthRule";

export function MonthAndWeek(days) {
  const [month, week] = days.split(",");
  return { month: Number(month), week };
}

export function CreateMonth(month, week) {
  const weeks = WEEKS;
  const monthLength = MonthLength(month);
  const startWeek = weeks.indexOf(week);
  const result = [];

  for (let i = 0; i < monthLength; i++) {
    result.push({
      date: i + 1,
      week: weeks[(startWeek + i) % 7],
    });
  }

  return result;
}
