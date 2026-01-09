import { Console } from "@woowacourse/mission-utils";
import { CreateMonth, MonthAndWeek } from "../model/month";
import {
  InputDays,
  InputHolidayWorkers,
  InputWeekWorkers,
} from "../view/inputView";
import { MonthLength, Weeks } from "../model/monthRule";

class OnCallController {
  async start() {
    await this.readMonthAndWeek();
    const weekWorkers = await InputWeekWorkers();
    const holidayWorkers = await InputHolidayWorkers();
  }

  async readMonthAndWeek() {
    const days = await InputDays();
    const { month, week } = MonthAndWeek(days);
    const createMonth = CreateMonth(month, week);
    console.log(createMonth);
  }
}

export default OnCallController;
