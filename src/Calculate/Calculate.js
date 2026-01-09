import {MENU_TYPE} from "../constants.js";
import {gift, menu} from "../menu.js";

export class Calculate {
  #discountArr = Array(4);
  #badge;

  constructor(isWeekEnd, isSpecialDay, dDay, orderType, total) {
    this.#discountArr[0] = this.#calcXmasDiscount(dDay);
    this.#discountArr[1] = isWeekEnd ? this.#weekEndDiscount(orderType) : this.#weekDiscount(orderType);
    this.#discountArr[2] = this.#specialDayDiscount(isSpecialDay);
    this.#discountArr[3] = this.#calcGift(total);
    this.#badge = this.#calcBadge();
  }

  getBadge() {
    return this.#badge;
  }

  getResult() {
    return [...this.#discountArr];
  }

  getTotalDiscount() {
    return this.#discountArr.reduce((acc, cur) => acc + cur, 0);
  }

  getActualPay(total) {
    return total - this.getTotalDiscount() + this.#discountArr[3];
  }

  #specialDayDiscount(isSpecialDat) {
    if (isSpecialDat) return 1000;
    return 0;
  }

  #calcBadge() {
    const total = this.getTotalDiscount();
    if (total >= 20_000) {
      return '산타';
    }
    if (total >= 10_000) {
      return '트리';
    }
    if (total >= 5_000) {
      return '별';
    }
    return '없음';
  }

  #calcGift(total) {
    const totalPriceOfGift = gift.reduce((acc, cur) => {
      return acc + menu[cur][1];
    }, 0);
    if (total > 120_000) {
      return totalPriceOfGift;
    }
    return 0;
  }

  #weekEndDiscount(orderType) {
    return orderType[MENU_TYPE.MAIN] * 2023;
  }

  #weekDiscount(orderType) {
    return orderType[MENU_TYPE.DESERT] * 2023;
  }

  #calcXmasDiscount(dDay) {
    if (dDay < 0) return 0;
    return 3400 - (dDay * 100);
  }
}