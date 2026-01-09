import {Console} from "@woowacourse/mission-utils";
import {OUTPUT_HEADER} from "../constants.js";
import {gift} from "../menu.js";

export class OutputView {
  printHeader() {
    Console.print('12월 3일에 우테코 식당에서 받을 이벤트 혜택 미리 보기!');
  }

  printOrder(orders) {
    const orderArr = orders.map(arr => {
      return arr.join(' ') + '개';
    });
    orderArr.unshift(OUTPUT_HEADER.ORDER);

    Console.print(orderArr.join('\n'));
  }

  printTotalPrice(total) {
    Console.print(OUTPUT_HEADER.TOTAL_PRICE);
    Console.print(total.toLocaleString() + '원');
  }

  printDiscount(discount, isWeekEnd, totalDiscount, actualPay) {
    this.printGift(discount[3]);
    this.printDisCountList(discount, isWeekEnd);
    this.printTotalDiscount(totalDiscount);
    this.printActualPay(actualPay);
  }

  printBadge(badge) {
    Console.print(OUTPUT_HEADER.BADGE);
    Console.print(badge);
  }

  printActualPay(actualPay) {
    Console.print(OUTPUT_HEADER.AFTER_DISCOUNT);
    Console.print(actualPay.toLocaleString() + '원');
  }

  printTotalDiscount(totalDiscount) {
    Console.print(OUTPUT_HEADER.TOTAL_DISCOUNT);
    Console.print('-' + totalDiscount.toLocaleString() + '원');
  }

  printDisCountList(discount, isWeekEnd) {
    const str = isWeekEnd ? ['크리스마스 디데이 할인', '주말 할인', '특별 할인', '증정 이벤트'] : ['크리스마스 디데이 할인', '평일 할인', '특별 할인', '증정 이벤트'];
    const arr = [];
    discount.forEach((value, index) => {
      if (value > 0) {
        arr.push(str[index] + ': -' + value.toLocaleString() + '원');
      }
    });
    Console.print(OUTPUT_HEADER.DISCOUNT_LIST);
    Console.print(arr.length ? arr.join('\n') : '없음');
  }

  printGift(price) {
    Console.print(OUTPUT_HEADER.GIFT);
    if (price) {
      Console.print(gift.join('\n'));
      return;
    }
    Console.print('없음');
  }

}
