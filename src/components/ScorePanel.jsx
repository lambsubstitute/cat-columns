export default function ScorePanel({ score, highScore, level, chain }) {
  return (
    <div className="score-panel">
      <div className="score-block">
        <div className="panel-label">Score</div>
        <div className="score-value">{score.toLocaleString()}</div>
      </div>
      <div className="score-block">
        <div className="panel-label">Best</div>
        <div className="score-value hi-score">{highScore.toLocaleString()}</div>
      </div>
      <div className="score-block">
        <div className="panel-label">Level</div>
        <div className="score-value">{level}</div>
      </div>
      {chain >= 2 && (
        <div className="chain-badge">
          {chain}x Chain!
        </div>
      )}
      <div className="controls-help">
        <div className="panel-label">Controls</div>
        <div className="controls-list">
          <span>← →</span><span>Move</span>
          <span>↑</span><span>Cycle</span>
          <span>↓</span><span>Soft drop</span>
          <span>Space</span><span>Hard drop</span>
          <span>P</span><span>Pause</span>
        </div>
      </div>
    </div>
  );
}
