// src/Components/ModeSelector.jsx
import React from "react";
import Mark from "./Mark";
import { ANDROID_APP_URL } from "../config";

function CpuIcon() {
  return (
    <svg viewBox="0 0 64 64" className="cpu-icon" aria-hidden="true" focusable="false">
      <rect x="12" y="18" width="40" height="32" rx="9" />
      <line x1="32" y1="18" x2="32" y2="9" />
      <circle cx="32" cy="7" r="2.5" className="cpu-dot" />
      <circle cx="24" cy="33" r="3.5" className="cpu-dot" />
      <circle cx="40" cy="33" r="3.5" className="cpu-dot" />
      <line x1="25" y1="43" x2="39" y2="43" />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg viewBox="0 0 24 24" className="icon" aria-hidden="true" focusable="false">
      <path d="M8 8a4 4 0 0 1 8 0v7H8z" />
      <path d="M6 9v5M18 9v5M9 19v-2M15 19v-2" />
      <path d="M9 7 7.5 5M15 7l1.5-2" />
    </svg>
  );
}

export default function ModeSelector({ onChooseMode }) {
  return (
    <section className="screen" aria-labelledby="mode-title">
      <h2 id="mode-title" className="screen-title">Choose your game</h2>
      <p className="screen-sub">Challenge a friend, or take on the computer.</p>

      <div className="mode-cards">
        <button className="mode-card" onClick={() => onChooseMode("pvp")}>
          <span className="mode-art">
            <Mark symbol="x" className="mini" />
            <Mark symbol="o" className="mini" />
          </span>
          <span className="mode-name">Player vs Player</span>
          <span className="mode-desc">Pass and play on the same screen</span>
        </button>

        <button className="mode-card" onClick={() => onChooseMode("cpu")}>
          <span className="mode-art">
            <CpuIcon />
          </span>
          <span className="mode-name">Player vs Computer</span>
          <span className="mode-desc">Easy, medium, or unbeatable</span>
        </button>
      </div>

      <a
        className="download-link"
        href={ANDROID_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        download
      >
        <AndroidIcon />
        <span className="download-text">
          <span className="download-name">Download for Android</span>
          <span className="download-desc">Install the app on your phone (.apk)</span>
        </span>
      </a>
    </section>
  );
}
