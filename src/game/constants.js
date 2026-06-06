export const COLS = 6;
export const ROWS = 13;
export const SPAWN_COL = 2;
export const SPAWN_TOP_ROW = -2;
export const CLEARS_PER_LEVEL = 10;
export const MAX_LEVEL = 15;
export const HIGH_SCORE_KEY = 'catColumnsHighScore';

export const CATS = [
  null,
  { emoji: '😸', color: '#f9c74f', shadow: '#d4a017' },
  { emoji: '😹', color: '#4cc9f0', shadow: '#1a8fb5' },
  { emoji: '😻', color: '#f72585', shadow: '#a3105a' },
  { emoji: '😾', color: '#7209b7', shadow: '#4a0078' },
  { emoji: '😼', color: '#4ade80', shadow: '#22a84e' },
];

export function getSpeed(level) {
  return Math.max(150, 800 - (level - 1) * 50);
}
