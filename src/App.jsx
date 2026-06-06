import { useReducer, useEffect } from 'react';
import Board from './components/Board.jsx';
import NextPiece from './components/NextPiece.jsx';
import ScorePanel from './components/ScorePanel.jsx';
import GameOverlay from './components/GameOverlay.jsx';
import { gameReducer, INITIAL_STATE } from './game/gameReducer.js';
import { getSpeed } from './game/constants.js';
import { useInterval } from './hooks/useInterval.js';
import './App.css';

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_STATE);

  useInterval(
    () => dispatch({ type: 'TICK' }),
    state.status === 'playing' ? getSpeed(state.level) : null
  );

  useEffect(() => {
    const handleKey = (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          dispatch({ type: 'MOVE_LEFT' });
          break;
        case 'ArrowRight':
          e.preventDefault();
          dispatch({ type: 'MOVE_RIGHT' });
          break;
        case 'ArrowUp':
          e.preventDefault();
          dispatch({ type: 'CYCLE_UP' });
          break;
        case 'ArrowDown':
          e.preventDefault();
          dispatch({ type: 'TICK' });
          break;
        case ' ':
          e.preventDefault();
          if (state.status === 'playing') dispatch({ type: 'HARD_DROP' });
          break;
        case 'p':
        case 'P':
          dispatch({ type: 'PAUSE' });
          break;
        case 'Enter':
          if (state.status !== 'playing') dispatch({ type: 'START_GAME' });
          break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [state.status]);

  const handleOverlayAction = () => {
    if (state.status === 'paused') {
      dispatch({ type: 'PAUSE' });
    } else {
      dispatch({ type: 'START_GAME' });
    }
  };

  return (
    <div className="app">
      <h1 className="game-title">😸 Cat Columns</h1>
      <div className="game-area">
        <div className="board-wrapper">
          <Board board={state.board} piece={state.piece} flashCells={state.flashCells} />
          <GameOverlay status={state.status} score={state.score} onStart={handleOverlayAction} />
        </div>
        <div className="sidebar">
          <NextPiece faces={state.nextFaces} />
          <ScorePanel
            score={state.score}
            highScore={state.highScore}
            level={state.level}
            chain={state.chain}
          />
        </div>
      </div>
    </div>
  );
}
