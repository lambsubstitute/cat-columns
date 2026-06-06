import { ROWS, COLS } from './constants.js';

export function applyGravity(board) {
  const newBoard = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
  for (let c = 0; c < COLS; c++) {
    const cells = [];
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][c] !== 0) cells.push(board[r][c]);
    }
    for (let i = 0; i < cells.length; i++) {
      newBoard[ROWS - 1 - i][c] = cells[i];
    }
  }
  return newBoard;
}
