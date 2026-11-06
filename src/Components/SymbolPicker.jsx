// src/Components/SymbolPicker.jsx
import React from "react";
import Mark from "./Mark";

export default function SymbolPicker({ onPick, onBack }) {
  return (
    <section className="screen" aria-labelledby="picker-title">
      <h2 id="picker-title" className="screen-title">Pick your side</h2>
      <p className="screen-sub">X always moves first in the opening round.</p>

      <div className="mode-cards">
        <button className="mode-card" onClick={() => onPick("x")}>
          <span className="mode-art"><Mark symbol="x" className="mini" /></span>
          <span className="mode-name">Play as X</span>
          <span className="mode-desc">You go first</span>
        </button>

        <button className="mode-card" onClick={() => onPick("o")}>
          <span className="mode-art"><Mark symbol="o" className="mini" /></span>
          <span className="mode-name">Play as O</span>
          <span className="mode-desc">The computer goes first</span>
        </button>
      </div>

      <button className="link-btn" onClick={onBack}>Back</button>
    </section>
  );
}