// src/Components/WinnerModal.jsx
import React, { useEffect } from "react";
import Mark from "./Mark";

export default function WinnerModal({ winner, title, subtitle, onPlayAgain, onMenu, onClose }) {
  // Close with Escape
  useEffect(() => {
    if (!winner) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [winner, onClose]);

  if (!winner) return null;

  const isDraw = winner === "draw";

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-card">
        <div className={`modal-badge ${isDraw ? "draw" : `win-${winner}`}`}>
          {isDraw ? (
            <span className="draw-pair">
              <Mark symbol="x" className="mini" />
              <Mark symbol="o" className="mini" />
            </span>
          ) : (
            <Mark symbol={winner} className="big" />
          )}
        </div>

        <h3 id="result-title" className="modal-title">{title}</h3>
        <p className="modal-sub">{subtitle}</p>

        <div className="modal-actions">
          <button className="btn btn-primary" onClick={onPlayAgain} autoFocus>
            Play again
          </button>
          <button className="btn btn-ghost" onClick={onMenu}>
            Main menu
          </button>
        </div>
      </div>
    </div>
  );
}