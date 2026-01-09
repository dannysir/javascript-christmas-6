import {ERROR} from "../constants.js";

export class Calendar {
  #isWeekEnd;
  #isSpecialDay;
  #dDay;

  constructor(date) {
    this.#validate(date);
    this.#isWeekEnd = this.#checkWeekEnd(+date);
    this.#isSpecialDay = this.#checkSpecialDay(+date);
    this.#dDay = this.#xmasDday(+date);
  }

  getDateInfo() {
    return [this.#isWeekEnd, this.#isSpecialDay, this.#dDay];
  }

  #xmasDday(date) {
    return 25 - date;
  }

  #checkWeekEnd(date) {
    const result = date % 7;
    return result === 1 || result === 2;
  }

  #checkSpecialDay(date) {
    const specialDays = new Set([3, 10, 17, 24, 25, 31]);
    return specialDays.has(date);
  }

  #validate(date) {
    if (isNaN(date)) throw new Error(ERROR.DATE);
    if (+date < 1 || +date > 31) throw new Error(ERROR.DATE);
  }
}