import OnCallController from "./controller/onCallController";

class App {
  async run() {
    const controller = new OnCallController();
    await controller.start();
  }
}

export default App;
