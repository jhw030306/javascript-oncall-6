import { Console } from "@woowacourse/mission-utils";

export async function InputDays() {
  const days = await Console.readLineAsync(
    "비상 근무를 배정할 월과 시작 요일을 입력하세요.\n"
  );

  return days;
}
