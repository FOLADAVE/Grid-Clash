// src/Components/Mark.jsx
// Crisp SVG X / O marks. Using SVG (not PNGs) keeps them sharp at any size and
// lets them animate in with a "drawing" effect.
import React from "react";

export default function Mark({ symbol, className = "" }) {
  const cls = `mark mark-${symbol} ${className}`.trim();

  if (symbol === "x") {
    return (
      <svg viewBox="0 0 100 100" className={cls} aria-hidden="true" focusable="false">
        <path pathLength="1" d="M26 26 L74 74" />
        <path pathLength="1" d="M74 26 L26 74" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={cls} aria-hidden="true" focusable="false">
      <circle pathLength="1" cx="50" cy="50" r="25" />
    </svg>
  );
}