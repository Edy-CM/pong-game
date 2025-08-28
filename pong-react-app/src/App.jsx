import React, { useState } from 'react';
import ScoreBoard from './components/ScoreBoard';
import GameCanvas from './components/GameCanvas';
import './App.css';

function App() {
  const [score, setScore] = useState({ player1: 0, player2: 0 });

  const handleScoreChange = (newScore) => {
    setScore(newScore);
  };

  return (
    <div className="app">
      <h1>Pong con React</h1>
      <ScoreBoard player1Score={score.player1} player2Score={score.player2} />
      <GameCanvas onScoreChange={handleScoreChange} />
    </div>
  );
}

export default App;
