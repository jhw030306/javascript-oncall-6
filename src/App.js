import { InputDays } from "./view/inputView.js";
import { Console } from "@woowacourse/mission-utils";
class App {
  async run() {
    const days = await InputDays();
    Console.print(days);
  }
}

export default App;
