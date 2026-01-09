import {
  MonthLength,
  WEEKS,
  isWeekend,
  isHoliday,
} from "./monthRule";

export function MonthAndWeek(days) {
  const [month, week] = days.split(",");
  return { month: Number(month), week };
}

export function CreateMonth(month, startWeek) {
  const monthLength = MonthLength(month);
  const startIndex = WEEKS.indexOf(startWeek);
  const result = [];

  for (let i = 0; i < monthLength; i++) {
    const date = i + 1;
    const week = WEEKS[(startIndex + i) % 7];

    result.push({
      date,
      week,
      isHoliday: isWeekend(week) || isHoliday(month, date),
    });
  }

  return result;
}
