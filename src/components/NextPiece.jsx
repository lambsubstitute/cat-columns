import Cell from './Cell.jsx';

export default function NextPiece({ faces }) {
  return (
    <div className="next-piece-panel">
      <div className="panel-label">Next</div>
      <div className="next-piece-grid">
        {faces.map((catId, i) => (
          <Cell key={i} catId={catId} />
        ))}
      </div>
    </div>
  );
}
