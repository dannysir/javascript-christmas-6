import {Calendar} from "./Calendar/Calendar.js";
import {Order} from "./Order/Order.js";
import {Calculate} from "./Calculate/Calculate.js";
import {InputView} from "./view/InputView.js";
import {OutputView} from "./view/OutputView.js";
import {Console} from "@woowacourse/mission-utils";

class App {
  #input;
  #output;
  #calendar;
  #order;
  #calculate;

  constructor() {
    this.#input = new InputView();
    this.#output = new OutputView();
  }

  async run() {
    this.#calendar = await this.getInput1();
    this.#order = await this.getInput2();

    const [isWeekEnd, isSpecialDay, dDay] = this.#calendar.getDateInfo();
    const totalPrice = this.#order.getTotalPrice();
    const orderType = this.#order.getOrderCount();
    this.#calculate = new Calculate(isWeekEnd, isSpecialDay, dDay, orderType, totalPrice);
    this.#print(isWeekEnd);
  }

  #print(isWeekEnd) {
    this.#output.printHeader();
    this.#output.printOrder(this.#order.getOrder());
    this.#output.printTotalPrice(this.#order.getTotalPrice());
    this.#output.printDiscount(this.#calculate.getResult(), isWeekEnd, this.#calculate.getTotalDiscount(), this.#calculate.getActualPay(this.#order.getTotalPrice()));
    this.#output.printBadge(this.#calculate.getBadge());
  }

  async getInput1() {
    while (true) {
      try {
        const input = await this.#input.getDate();
        return new Calendar(input);
      } catch (e) {
        Console.print(e.message);
      }
    }

  }

  async getInput2() {
    while (true) {
      try {
        const input =  await this.#input.getOrder();
        return new Order(input);
      } catch (e) {
        Console.print(e.message);
      }
    }

  }
}

export default App;
