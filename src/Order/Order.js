import {menu} from "../menu.js";
import {ERROR, MENU_TYPE} from "../constants.js";

export class Order {
  #orderCount = {};
  #totalPrice = 0;
  #orderList = new Map();

  constructor(order) {
    const orderArr = this.#formatOrder(order);
    this.#validateOrder(orderArr);
    this.#orderCountInit();
    this.#processOrder(orderArr);
  }

  getOrder() {
    return [...this.#orderList.entries()];
  }

  getOrderCount() {
    const copyObj = {};
    const keys = Object.keys(this.#orderCount);
    keys.forEach(key => {
      copyObj[key] = this.#orderCount[key];
    });
    return copyObj;
  }

  getTotalPrice() {
    return this.#totalPrice;
  }

  #processOrder(order) {
    order.forEach(([menuName, num]) => {
      const [type, price] = menu[menuName];
      this.#orderCount[type] += +num;
      this.#totalPrice += price * num;
      this.#orderList.set(menuName, num);
    });
  }

  #orderCountInit() {
    for (const key in MENU_TYPE) {
      this.#orderCount[MENU_TYPE[key]] = 0;
    }
  }

  #formatOrder(order) {
    return order.split(',').map(v => v.trim().split('-'))
  }

  #validateOrder(order) {
    const visited = new Set();
    const menuArr = Object.keys(menu);
    let total = 0;
    order.forEach(([menuName, num]) => {
      if (!menuArr.indexOf(menuName)) throw new Error(ERROR.ORDER);
      if (isNaN(num)) throw new Error(ERROR.ORDER);
      if (+num < 1 || +num > 20) throw new Error(ERROR.ORDER);
      if (visited.has(menuName)) throw new Error(ERROR.ORDER);
      total += +num;
      visited.add(menuName);
    });
    if (total > 20) throw new Error(ERROR.ORDER);
  }
}
