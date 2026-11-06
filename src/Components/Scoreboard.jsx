// src/Components/Scoreboard.jsx
import React from "react";
import Mark from "./Mark";

export default function Scoreboard({ scores, turn, gameOver, labels }) {
  const card = (symbol) => (
    <div
      className={`score-card score-${symbol} ${!gameOver && turn === symbol ? "is-turn" : ""}`}
    >
      <Mark symbol={symbol} className="mini" />
      <div className="score-meta">
        <span className="score-label">{labels[symbol]}</span>
        <span className="score-value">{scores[symbol]}</span>
      </div>
    </div>
  );

  return (
    <div className="scoreboard" aria-label="Scoreboard">
      {card("x")}
      <div className="score-card score-draw">
        <div className="score-meta center">
          <span className="score-label">Draws</span>
          <span className="score-value">{scores.draw}</span>
        </div>
      </div>
      {card("o")}
    </div>
  );
}