// src/Components/DifficultySelector.jsx
import React from "react";

const LEVELS = [
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];

export default function DifficultySelector({ difficulty, setDifficulty }) {
  return (
    <div className="segmented" role="group" aria-label="CPU difficulty">
      {LEVELS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`seg-btn ${difficulty === id ? "active" : ""}`}
          aria-pressed={difficulty === id}
          onClick={() => setDifficulty(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}