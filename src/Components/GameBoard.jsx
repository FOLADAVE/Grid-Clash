// src/Components/GameBoard.jsx
import React from "react";
import Mark from "./Mark";

export default function GameBoard({ board, onCellClick, winLine, locked }) {
  return (
    <div className="board" role="group" aria-label="Game board">
      {board.map((cell, i) => {
        const row = Math.floor(i / 3) + 1;
        const col = (i % 3) + 1;
        const isWin = winLine.includes(i);
        const dim = winLine.length > 0 && !isWin;
        const label = `Row ${row}, column ${col}, ${cell ? cell.toUpperCase() : "empty"}`;

        return (
          <button
            key={i}
            type="button"
            className={`cell ${cell ? "filled" : ""} ${isWin ? "win" : ""} ${dim ? "dim" : ""}`}
            onClick={() => onCellClick(i)}
            disabled={!!cell || locked}
            aria-label={label}
          >
            {cell && <Mark symbol={cell} />}
          </button>
        );
      })}
    </div>
  );
}