import { COLS, ROWS, SPAWN_COL, SPAWN_TOP_ROW, CLEARS_PER_LEVEL, MAX_LEVEL, HIGH_SCORE_KEY, CATS } from './constants.js';
import { findMatches } from './matching.js';
import { applyGravity } from './gravity.js';

export function createEmptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

export function randomFaces() {
  return Array.from({ length: 3 }, () => Math.ceil(Math.random() * (CATS.length - 1)));
}

function loadHighScore() {
  return parseInt(localStorage.getItem(HIGH_SCORE_KEY) || '0', 10);
}

export function canMove(board, col, topRow) {
  if (col < 0 || col >= COLS) return false;
  for (let i = 0; i < 3; i++) {
    const r = topRow + i;
    if (r >= ROWS) return false;
    if (r >= 0 && board[r][col] !== 0) return false;
  }
  return true;
}

function landPiece(board, piece) {
  const newBoard = board.map(row => [...row]);
  for (let i = 0; i < 3; i++) {
    const r = piece.topRow + i;
    if (r >= 0 && r < ROWS) {
      newBoard[r][piece.col] = piece.faces[i];
    }
  }
  return newBoard;
}

function calcScore(matchCount, level, chain) {
  return matchCount * 50 * level * chain;
}

function processChain(board, level, score, clearsTotal) {
  let currentBoard = board;
  let currentScore = score;
  let currentClears = clearsTotal;
  let chain = 1;

  while (true) {
    const matches = findMatches(currentBoard);
    if (matches.size === 0) break;

    currentScore += calcScore(matches.size, level, chain);
    currentClears += matches.size;

    const cleared = currentBoard.map((row, r) =>
      row.map((cell, c) => (matches.has(`${r},${c}`) ? 0 : cell))
    );
    currentBoard = applyGravity(cleared);
    chain++;
  }

  return { board: currentBoard, score: currentScore, clearsTotal: currentClears, chainCount: chain - 1 };
}

function handleLanding(state, piece) {
  const landedBoard = landPiece(state.board, piece);
  const { board: finalBoard, score, clearsTotal, chainCount } = processChain(
    landedBoard, state.level, state.score, state.clearsTotal
  );

  const newHighScore = Math.max(score, state.highScore);
  if (newHighScore > state.highScore) {
    localStorage.setItem(HIGH_SCORE_KEY, String(newHighScore));
  }

  const newLevel = Math.min(MAX_LEVEL, 1 + Math.floor(clearsTotal / CLEARS_PER_LEVEL));

  if (!canMove(finalBoard, SPAWN_COL, SPAWN_TOP_ROW)) {
    return {
      ...state,
      board: finalBoard,
      score,
      clearsTotal,
      highScore: newHighScore,
      level: newLevel,
      piece: null,
      status: 'gameover',
      chain: chainCount,
    };
  }

  return {
    ...state,
    board: finalBoard,
    piece: { col: SPAWN_COL, topRow: SPAWN_TOP_ROW, faces: state.nextFaces },
    nextFaces: randomFaces(),
    score,
    highScore: newHighScore,
    level: newLevel,
    clearsTotal,
    chain: chainCount,
  };
}

export const INITIAL_STATE = {
  board: createEmptyBoard(),
  piece: null,
  nextFaces: randomFaces(),
  score: 0,
  highScore: loadHighScore(),
  level: 1,
  clearsTotal: 0,
  status: 'idle',
  chain: 0,
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      return {
        ...INITIAL_STATE,
        highScore: state.highScore,
        piece: { col: SPAWN_COL, topRow: SPAWN_TOP_ROW, faces: state.nextFaces },
        nextFaces: randomFaces(),
        status: 'playing',
      };
    }

    case 'PAUSE': {
      if (state.status === 'playing') return { ...state, status: 'paused' };
      if (state.status === 'paused') return { ...state, status: 'playing' };
      return state;
    }

    case 'TICK': {
      if (state.status !== 'playing' || !state.piece) return state;
      const { piece, board } = state;

      if (canMove(board, piece.col, piece.topRow + 1)) {
        return { ...state, piece: { ...piece, topRow: piece.topRow + 1 } };
      }

      return handleLanding(state, piece);
    }

    case 'MOVE_LEFT': {
      if (state.status !== 'playing' || !state.piece) return state;
      const { piece, board } = state;
      if (canMove(board, piece.col - 1, piece.topRow)) {
        return { ...state, piece: { ...piece, col: piece.col - 1 } };
      }
      return state;
    }

    case 'MOVE_RIGHT': {
      if (state.status !== 'playing' || !state.piece) return state;
      const { piece, board } = state;
      if (canMove(board, piece.col + 1, piece.topRow)) {
        return { ...state, piece: { ...piece, col: piece.col + 1 } };
      }
      return state;
    }

    case 'CYCLE_UP': {
      if (state.status !== 'playing' || !state.piece) return state;
      const { faces } = state.piece;
      return { ...state, piece: { ...state.piece, faces: [faces[1], faces[2], faces[0]] } };
    }

    case 'HARD_DROP': {
      if (state.status !== 'playing' || !state.piece) return state;
      const { piece, board } = state;
      let topRow = piece.topRow;
      while (canMove(board, piece.col, topRow + 1)) topRow++;
      return handleLanding(state, { ...piece, topRow });
    }

    default:
      return state;
  }
}
