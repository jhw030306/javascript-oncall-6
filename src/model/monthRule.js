export const WEEKS = [
  "일",
  "월",
  "화",
  "수",
  "목",
  "금",
  "토",
];

export function MonthLength(month) {
  if (month === 2) return 28;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
}

export const HOLIDAYS = {
  1: [1],
  3: [1],
  5: [5],
  6: [6],
  8: [15],
  10: [3, 9],
  12: [25],
};

export function isWeekend(week) {
  return week === "토" || week === "일";
}

export function isHoliday(month, date) {
  return HOLIDAYS[month]?.includes(date) ?? false;
}
