export default function GameOverlay({ status, score, onStart }) {
  if (status === 'playing') return null;

  return (
    <div className="overlay">
      <div className="overlay-box">
        {status === 'idle' && (
          <>
            <div className="overlay-title">😸 Cat Columns 😸</div>
            <div className="overlay-sub">Match 3+ cats in a row!</div>
            <button className="overlay-btn" onClick={onStart}>Start Game</button>
            <div className="overlay-hint">or press Enter</div>
          </>
        )}
        {status === 'paused' && (
          <>
            <div className="overlay-title">Paused</div>
            <button className="overlay-btn" onClick={onStart}>Resume</button>
            <div className="overlay-hint">or press P</div>
          </>
        )}
        {status === 'gameover' && (
          <>
            <div className="overlay-title">Game Over</div>
            <div className="overlay-score">Score: {score.toLocaleString()}</div>
            <button className="overlay-btn" onClick={onStart}>Play Again</button>
            <div className="overlay-hint">or press Enter</div>
          </>
        )}
      </div>
    </div>
  );
}
