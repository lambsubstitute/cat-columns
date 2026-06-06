import { CATS } from '../game/constants.js';

export default function Cell({ catId, ghost = false, flash = false }) {
  const cat = CATS[catId];

  const style = cat
    ? {
        backgroundColor: ghost ? `${cat.color}44` : cat.color,
        boxShadow: ghost ? 'none' : `inset 0 -3px 0 ${cat.shadow}, inset 0 2px 0 rgba(255,255,255,0.3)`,
        opacity: ghost ? 0.4 : 1,
      }
    : {};

  return (
    <div className={`cell${flash ? ' cell-flash' : ''}`} style={style}>
      {cat && <span className="cell-emoji">{cat.emoji}</span>}
    </div>
  );
}
