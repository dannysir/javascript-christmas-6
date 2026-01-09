import {Order} from "./Order.js";
import {ERROR} from "../constants.js";

describe('Order test', () => {
  test('옳바른 주분', () => {
    const order = '타파스-1,제로콜라-1';
    const totalPrice = 8500;
    const orderType = {
      'appetizer': 1,
      'main': 0,
      'desert': 0,
      'drink': 1,
    };

    const myOrder = new Order(order);

    expect(myOrder.getTotalPrice()).toBe(totalPrice);
    expect(myOrder.getOrderCount()).toEqual((orderType));
  });


});

describe('Order 예외처리 테스트', () => {
  test('예외처리 중복 이름', () => {
    const order = '타파스-1,타파스-1';

    expect(() => new Order(order)).toThrow(ERROR.DEFAULT)
  });

  test('주문 20개 초과 ', () => {
    const order = '타파스-10,제로콜라-11';

    expect(() => new Order(order)).toThrow(ERROR.DEFAULT)
  });

  test('주문 0개', () => {
    const order = '타파스-0,제로콜라-11';

    expect(() => new Order(order)).toThrow(ERROR.DEFAULT)
  });
});