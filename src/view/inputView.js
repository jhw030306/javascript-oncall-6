import { Console } from "@woowacourse/mission-utils";

export async function InputDays() {
  const days = await Console.readLineAsync(
    "비상 근무를 배정할 월과 시작 요일을 입력하세요.\n"
  );

  return days;
}

export async function InputWeekWorkers() {
  const weekWorkers = await Console.readLineAsync(
    "평일 비상 근무 순번대로 사원 닉네임을 입력하세요.\n"
  );

  return weekWorkers;
}

export async function InputHolidayWorkers() {
  const holidayWorkers = await Console.readLineAsync(
    "휴일 비상 근무 순번대로 사원 닉네임을 입력하세요.\n"
  );

  return holidayWorkers;
}
