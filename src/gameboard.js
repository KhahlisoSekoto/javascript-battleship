export default class Gameboard {
  #size = 10;
  #grid;
  #ships = [];
  #attackedCoords = new Set();

  constructor() {
    this.#grid = Array.from({ length: this.#size }, () =>
      Array(this.#size).fill(null)
    );
    this.missedAttacks = [];
  }

  getCell(row, col) {
    if (!this.#isInBounds(row, col)) return null;
    return this.#grid[row][col];
  }

  placeShip(ship, [startRow, startCol], orientation = 'horizontal') {
    const targetCells = [];

    for (let i = 0; i < ship.length; i += 1) {
      const row = orientation === 'vertical' ? startRow + i : startRow;
      const col = orientation === 'horizontal' ? startCol + i : startCol;

      if (!this.#isInBounds(row, col) || this.#grid[row][col] !== null) {
        return false;
      }

      targetCells.push([row, col]);
    }

    targetCells.forEach(([row, col]) => {
      this.#grid[row][col] = ship;
    });

    this.#ships.push(ship);
    return true;
  }

  receiveAttack([row, col]) {
    if (!this.#isInBounds(row, col)) return 'invalid';

    const coordKey = `${row},${col}`;
    if (this.#attackedCoords.has(coordKey)) {
      return 'already-attacked';
    }

    this.#attackedCoords.add(coordKey);
    const target = this.#grid[row][col];

    if (target) {
      target.hit();
      return 'hit';
    }

    this.missedAttacks.push([row, col]);
    return 'miss';
  }

  allShipsSunk() {
    return (
      this.#ships.length > 0 && this.#ships.every((ship) => ship.isSunk())
    );
  }

  hasBeenAttacked(row, col) {
    return this.#attackedCoords.has(`${row},${col}`);
  }

  #isInBounds(row, col) {
    return (
      row >= 0 && row < this.#size && col >= 0 && col < this.#size
    );
  }
}
