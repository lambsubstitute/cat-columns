import { ROWS, COLS } from './constants.js';

const DIRECTIONS = [
  [0, 1],   // horizontal →
  [1, 0],   // vertical ↓
  [1, 1],   // diagonal ↘
  [1, -1],  // diagonal ↙
];

export function findMatches(board) {
  const matched = new Set();

  for (const [dr, dc] of DIRECTIONS) {
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const face = board[r][c];
        if (!face) continue;

        const run = [];
        let nr = r, nc = c;
        while (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && board[nr][nc] === face) {
          run.push(`${nr},${nc}`);
          nr += dr;
          nc += dc;
        }

        if (run.length >= 3) run.forEach(k => matched.add(k));
      }
    }
  }

  return matched;
}
