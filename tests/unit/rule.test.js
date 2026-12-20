const { calcArrival } = require('../../src/rule');

describe('calcArrival', () => {
  test('high priority — через 2 часа', () => {
    const before = Date.now();
    const arrival = calcArrival('high').getTime();
    const after = Date.now();
    expect(arrival).toBeGreaterThanOrEqual(before + 2 * 3600 * 1000);
    expect(arrival).toBeLessThanOrEqual(after + 2 * 3600 * 1000);
  });

  test('normal priority — через 4 часа', () => {
    const before = Date.now();
    const arrival = calcArrival('normal').getTime();
    const after = Date.now();
    expect(arrival).toBeGreaterThanOrEqual(before + 4 * 3600 * 1000);
    expect(arrival).toBeLessThanOrEqual(after + 4 * 3600 * 1000);
  });

  test('low priority — через 6 часов', () => {
    const before = Date.now();
    const arrival = calcArrival('low').getTime();
    const after = Date.now();
    expect(arrival).toBeGreaterThanOrEqual(before + 6 * 3600 * 1000);
    expect(arrival).toBeLessThanOrEqual(after + 6 * 3600 * 1000);
  });
});