import {
  InputDays,
  InputWeekWorkers,
} from "./view/inputView.js";
import { Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    const days = await InputDays();
    const weekWorkers = await InputWeekWorkers();
    Console.print(weekWorkers);
  }
}

export default App;
