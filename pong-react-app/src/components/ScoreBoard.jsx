import React from 'react';

function ScoreBoard({ player1Score, player2Score }) {
  return (
    <div className="scoreboard">
      <span>Jugador 1: {player1Score}</span>
      <span>Jugador 2: {player2Score}</span>
    </div>
  );
}

export default ScoreBoard;
