import Gameboard from '../src/gameboard.js';
import Ship from '../src/ship.js';

describe('Gameboard', () => {
  let board;

  beforeEach(() => {
    board = new Gameboard();
  });

  test('places a ship horizontally at specific coordinates', () => {
    const ship = new Ship(3);
    expect(board.placeShip(ship, [0, 0], 'horizontal')).toBe(true);
    expect(board.getCell(0, 0)).toBe(ship);
    expect(board.getCell(0, 1)).toBe(ship);
    expect(board.getCell(0, 2)).toBe(ship);
    expect(board.getCell(0, 3)).toBeNull();
  });

  test('places a ship vertically at specific coordinates', () => {
    const ship = new Ship(3);
    expect(board.placeShip(ship, [2, 1], 'vertical')).toBe(true);
    expect(board.getCell(2, 1)).toBe(ship);
    expect(board.getCell(3, 1)).toBe(ship);
    expect(board.getCell(4, 1)).toBe(ship);
  });

  test('rejects out-of-bounds ship placement', () => {
    const ship = new Ship(4);
    expect(board.placeShip(ship, [0, 8], 'horizontal')).toBe(false);
    expect(board.placeShip(ship, [8, 0], 'vertical')).toBe(false);
    expect(board.getCell(0, 8)).toBeNull();
  });

  test('rejects overlapping ship placement', () => {
    const ship1 = new Ship(3);
    const ship2 = new Ship(3);
    board.placeShip(ship1, [1, 1], 'horizontal');
    expect(board.placeShip(ship2, [0, 2], 'vertical')).toBe(false);
    expect(board.getCell(0, 2)).toBeNull();
  });

  test('records a hit on a ship when attacked at its coordinates', () => {
    const ship = new Ship(2);
    board.placeShip(ship, [0, 0], 'horizontal');

    const result = board.receiveAttack([0, 0]);
    expect(result).toBe('hit');
    expect(ship.isSunk()).toBe(false);

    board.receiveAttack([0, 1]);
    expect(ship.isSunk()).toBe(true);
  });

  test('records missed attacks separately', () => {
    board.receiveAttack([0, 0]);
    board.receiveAttack([5, 5]);
    expect(board.missedAttacks).toHaveLength(2);
    expect(board.missedAttacks[0]).toEqual([0, 0]);
    expect(board.missedAttacks[1]).toEqual([5, 5]);
  });

  test('prevents duplicate attacks on the same coordinate', () => {
    const ship = new Ship(2);
    board.placeShip(ship, [0, 0], 'horizontal');

    board.receiveAttack([0, 0]);
    expect(board.receiveAttack([0, 0])).toBe('already-attacked');
    expect(ship.isSunk()).toBe(false);
  });

  test('reports when all placed ships have been sunk', () => {
    const ship1 = new Ship(1);
    const ship2 = new Ship(2);
    board.placeShip(ship1, [0, 0], 'horizontal');
    board.placeShip(ship2, [2, 0], 'horizontal');

    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack([0, 0]);
    board.receiveAttack([2, 0]);
    expect(board.allShipsSunk()).toBe(false);

    board.receiveAttack([2, 1]);
    expect(board.allShipsSunk()).toBe(true);
  });

test('places a full standard fleet randomly without overlapping', () => {
  board.placeFleetRandomly(Array.of(5, 4, 3, 3, 2));
  let occupiedCells = 0;

  for (let r = 0; r < 10; r += 1) {
    for (let c = 0; c < 10; c += 1) {
      if (board.getCell(r, c) !== null) occupiedCells += 1;
    }
  }

  expect(occupiedCells).toBe(17);
});
});
