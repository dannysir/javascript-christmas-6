import {Calendar} from "./Calendar.js";

describe('Calendar test', () => {
  test('special day', () => {
    const calendar = new Calendar('25');
    const result = [false, true, 0];

    expect(calendar.getDateInfo()).toEqual(result);
  });

  test('예외처리', () => {
    expect(() => new Calendar('a')).toThrow("[ERROR] 유효하지 않은 날짜입니다. 다시 입력해 주세요.");
  });
});