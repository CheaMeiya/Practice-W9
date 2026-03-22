// src/components/GameOver.jsx
import React from 'react';

export default function GameOver({ winner, onRestart }) {
  // Handle draw case
  const message =
    winner === "draw"
      ? "It's a draw!"
      : winner
      ? `${winner} won the game!`
      : "Game Over";

  return (
    <div className="game-over">
      <h2>{message}</h2>
      <button onClick={onRestart}>Restart</button>
    </div>
  );
}