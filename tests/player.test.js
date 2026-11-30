import Player from '../src/player.js';
import Gameboard from '../src/gameboard.js';
import Ship from '../src/ship.js';

describe('Player', () => {
  test('creates real and computer players with their own gameboards', () => {
    const human = new Player('real');
    const computer = new Player('computer');

    expect(human.type).toBe('real');
    expect(computer.type).toBe('computer');
    expect(human.gameboard).toBeInstanceOf(Gameboard);
    expect(computer.gameboard).toBeInstanceOf(Gameboard);
    expect(human.gameboard).not.toBe(computer.gameboard);
  });

    test('computer targets adjacent squares after scoring a hit', () => {
  const human = new Player('real');
  const computer = new Player('computer');
  const ship = new Ship(3);
  human.gameboard.placeShip(ship, Array.of(4, 4), 'horizontal');

  let hitFound = false;
  for (let i = 0; i < 100; i += 1) {
    const result = computer.makeRandomMove(human.gameboard);
    if (result === 'hit') {
      hitFound = true;
      break;
    }
  }

  expect(hitFound).toBe(true);

  for (let i = 0; i < 8 && !ship.isSunk(); i += 1) {
    computer.makeRandomMove(human.gameboard);
  }

  expect(ship.isSunk()).toBe(true);
});


  test('attacks an enemy gameboard at given coordinates', () => {
    const human = new Player('real');
    const computer = new Player('computer');
    const ship = new Ship(2);
    computer.gameboard.placeShip(ship, Array.of(0, 0), 'horizontal');

    const result = human.attack(computer.gameboard, Array.of(0, 0));
    expect(result).toBe('hit');
  });

  test('computer makes 100 random legal moves without repeating coordinates', () => {
    const human = new Player('real');
    const computer = new Player('computer');

    for (let i = 0; i < 100; i += 1) {
      const result = computer.makeRandomMove(human.gameboard);
      expect(result).toBe('miss');
    }

    expect(human.gameboard.missedAttacks).toHaveLength(100);
  });
});
