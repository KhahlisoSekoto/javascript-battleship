import Ship from '../src/ship.js';

describe('Ship', () => {
  test('creates a ship with the given length and is not sunk initially', () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
    expect(ship.isSunk()).toBe(false);
  });

  test('marks the ship as sunk once hits equal its length', () => {
    const ship = new Ship(2);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});
