import { useMemo } from 'react';
import Cell from './Cell.jsx';
import { ROWS, COLS } from '../game/constants.js';
import { canMove } from '../game/gameReducer.js';

function getGhostRow(board, piece) {
  if (!piece) return null;
  let topRow = piece.topRow;
  while (canMove(board, piece.col, topRow + 1)) topRow++;
  return topRow === piece.topRow ? null : topRow;
}

export default function Board({ board, piece, flashCells }) {
  const displayBoard = useMemo(() => {
    const display = board.map(row => row.map(catId => ({ catId, ghost: false })));

    const ghostRow = getGhostRow(board, piece);
    if (ghostRow !== null && piece) {
      for (let i = 0; i < 3; i++) {
        const r = ghostRow + i;
        if (r >= 0 && r < ROWS && display[r][piece.col].catId === 0) {
          display[r][piece.col] = { catId: piece.faces[i], ghost: true };
        }
      }
    }

    if (piece) {
      for (let i = 0; i < 3; i++) {
        const r = piece.topRow + i;
        if (r >= 0 && r < ROWS) {
          display[r][piece.col] = { catId: piece.faces[i], ghost: false };
        }
      }
    }

    return display;
  }, [board, piece]);

  return (
    <div className="board">
      {displayBoard.map((row, r) =>
        row.map((cell, c) => (
          <Cell
            key={`${r},${c}`}
            catId={cell.catId}
            ghost={cell.ghost}
            flash={flashCells?.has(`${r},${c}`)}
          />
        ))
      )}
    </div>
  );
}
