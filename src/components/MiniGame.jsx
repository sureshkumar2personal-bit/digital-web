import React from 'react';
import './MiniGame.css';

const MiniGame = () => {
  const handlePlay = () => {
    console.log('Navigate to RitualPuzzle');
  };

  return (
    <div className="mini-game">
      <div className="game-content">
        <div className="game-info">
          <h3 className="title">Tile Shuffle Ritual</h3>
          <p className="description">
            Complete the puzzle to earn offerings
          </p>
        </div>
        <button className="play-button" onClick={handlePlay}>
          Play Ritual
        </button>
      </div>
    </div>
  );
};

export default MiniGame;