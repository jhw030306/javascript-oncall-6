export const WEEKS = [
  "월",
  "화",
  "수",
  "목",
  "금",
  "토",
  "일",
];

export function MonthLength(month) {
  if (month === 2) return 28;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
}
