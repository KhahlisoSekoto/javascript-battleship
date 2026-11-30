import Gameboard from './gameboard.js';

export default class Player {
  #availableMoves = [];
  #targetQueue = [];

  constructor(type = 'real') {
    this.type = type;
    this.gameboard = new Gameboard();
    this.#initAvailableMoves();
  }

  #initAvailableMoves() {
    for (let row = 0; row < 10; row += 1) {
      for (let col = 0; col < 10; col += 1) {
        this.#availableMoves.push(Array.of(row, col));
      }
    }
  }

  attack(enemyGameboard, coords) {
    return enemyGameboard.receiveAttack(coords);
  }

  makeRandomMove(enemyGameboard) {
    let coords = this.#getNextQueuedTarget();

    if (!coords) {
      if (this.#availableMoves.length === 0) return null;
      const randomIndex = Math.floor(
        Math.random() * this.#availableMoves.length
      );
      coords = this.#availableMoves.splice(randomIndex, 1).at(0);
    }

    const result = enemyGameboard.receiveAttack(coords);

    if (result === 'hit') {
      this.#enqueueAdjacentCells(coords);
    }

    return result;
  }

  #getNextQueuedTarget() {
    while (this.#targetQueue.length > 0) {
      const next = this.#targetQueue.shift();
      const index = this.#availableMoves.findIndex(
        ([r, c]) => r === next.at(0) && c === next.at(1)
      );

      if (index !== -1) {
        this.#availableMoves.splice(index, 1);
        return next;
      }
    }
    return null;
  }

  #enqueueAdjacentCells([row, col]) {
    const directions = [
      Array.of(-1, 0),
      Array.of(1, 0),
      Array.of(0, -1),
      Array.of(0, 1),
    ];

    directions.forEach(([dRow, dCol]) => {
      const nextRow = row + dRow;
      const nextCol = col + dCol;
      const isAvailable = this.#availableMoves.some(
        ([r, c]) => r === nextRow && c === nextCol
      );

      if (isAvailable) {
        this.#targetQueue.push(Array.of(nextRow, nextCol));
      }
    });
  }
}