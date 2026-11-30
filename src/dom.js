export function renderBoard(container, gameboard, { hideShips = false } = {}) {
  container.innerHTML = '';

  for (let row = 0; row < 10; row += 1) {
    for (let col = 0; col < 10; col += 1) {
      const cellBtn = document.createElement('button');
      cellBtn.type = 'button';
      cellBtn.classList.add('cell');
      cellBtn.dataset.row = row;
      cellBtn.dataset.col = col;

      const occupant = gameboard.getCell(row, col);
      const attacked = gameboard.hasBeenAttacked(row, col);

      if (attacked && occupant) {
        cellBtn.classList.add('hit');
        if (occupant.isSunk()) {
          cellBtn.classList.add('sunk');
          cellBtn.textContent = '✕';
        }
      } else if (attacked) {
        cellBtn.classList.add('miss');
      } else if (occupant && !hideShips) {
        cellBtn.classList.add('ship');
      }

      container.appendChild(cellBtn);
    }
  }
}

export function updateStatus(message) {
  const statusEl = document.getElementById('status-message');
  statusEl.textContent = message;
}

