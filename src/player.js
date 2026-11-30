import Gameboard from './gameboard.js';

export default class Player {
  #availableMoves = [];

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
    if (this.#availableMoves.length === 0) return null;

    const randomIndex = Math.floor(
      Math.random() * this.#availableMoves.length
    );
    const coords = this.#availableMoves.splice(randomIndex, 1)[0];

    return enemyGameboard.receiveAttack(coords);
  }
}
