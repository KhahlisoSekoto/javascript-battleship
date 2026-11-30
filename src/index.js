import Player from './player.js';
import { renderBoard, updateStatus } from './dom.js';

const playerBoardEl = document.getElementById('player-board');
const computerBoardEl = document.getElementById('computer-board');
const randomizeBtn = document.getElementById('randomize-btn');
const restartBtn = document.getElementById('restart-btn');

let human;
let computer;
let gameStarted = false;
let isGameOver = false;

function refreshBoards() {
  renderBoard(playerBoardEl, human.gameboard, { hideShips: false });
  renderBoard(computerBoardEl, computer.gameboard, { hideShips: true });
}

function initGame() {
  human = new Player('real');
  computer = new Player('computer');
  human.gameboard.placeFleetRandomly();
  computer.gameboard.placeFleetRandomly();

  gameStarted = false;
  isGameOver = false;
  randomizeBtn.disabled = false;
  updateStatus('Arrange your fleet, then click Enemy Waters to attack!');
  refreshBoards();
}

computerBoardEl.addEventListener('click', (event) => {
  if (isGameOver) return;

  const cell = event.target.closest('.cell');
  if (!cell) return;

  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const result = human.attack(computer.gameboard, Array.of(row, col));

  if (result === 'already-attacked' || result === 'invalid') return;

  if (!gameStarted) {
    gameStarted = true;
    randomizeBtn.disabled = true;
  }

  if (computer.gameboard.allShipsSunk()) {
    isGameOver = true;
    refreshBoards();
    updateStatus('Victory! You sank the entire enemy fleet!');
    return;
  }

  computer.makeRandomMove(human.gameboard);

  if (human.gameboard.allShipsSunk()) {
    isGameOver = true;
    refreshBoards();
    updateStatus('Defeat! The computer sank all your ships.');
    return;
  }

  refreshBoards();
  updateStatus(
    result === 'hit' ? 'Direct hit! Fire again.' : 'Missed! Your turn.'
  );
});

randomizeBtn.addEventListener('click', () => {
  if (gameStarted || isGameOver) return;
  human.gameboard.placeFleetRandomly();
  refreshBoards();
});

restartBtn.addEventListener('click', initGame);

initGame();
