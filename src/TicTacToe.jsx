import React, { useState, useEffect, useRef } from "react";
import "./TicTacToe.css";

import ModeSelector from "./Components/ModeSelector";
import SymbolPicker from "./Components/SymbolPicker";
import DifficultySelector from "./Components/DifficultySelector";
import Scoreboard from "./Components/Scoreboard";
import GameBoard from "./Components/GameBoard";
import WinnerModal from "./Components/WinnerModal";
import Mark from "./Components/Mark";

import { getMove, evaluateBoard } from "./utils/cpuLogic";

import moveSnd from "./assets/move.mp3";
import winSnd from "./assets/win.mp3";
import drawSnd from "./assets/draw.mp3";

const emptyBoard = () => Array(9).fill("");
const other = (s) => (s === "x" ? "o" : "x");
const NO_RESULT = { winner: "", line: [] };
const CPU_DELAY = 450; // ms, so the computer feels like it is "thinking"
const MODAL_DELAY = 900; // ms, so the winning line is visible before the modal

function readSoundPref() {
  try {
    return window.localStorage.getItem("gridclash-sound") !== "off";
  } catch (e) {
    return true;
  }
}

function SoundIcon({ on }) {
  return (
    <svg viewBox="0 0 24 24" className="icon" aria-hidden="true" focusable="false">
      <path d="M4 9v6h4l5 4V5L8 9H4z" />
      {on ? (
        <>
          <path d="M16 9.5a4 4 0 0 1 0 5" />
          <path d="M18.5 7a7.5 7.5 0 0 1 0 10" />
        </>
      ) : (
        <>
          <path d="M16.5 9.5l5 5" />
          <path d="M21.5 9.5l-5 5" />
        </>
      )}
    </svg>
  );
}

export default function TicTacToe() {
  const [screen, setScreen] = useState("menu"); // "menu" | "symbol" | "game"
  const [mode, setMode] = useState("pvp"); // "pvp" | "cpu"
  const [difficulty, setDifficulty] = useState("hard");
  const [playerSymbol, setPlayerSymbol] = useState("x");

  const [board, setBoard] = useState(emptyBoard);
  const [turn, setTurn] = useState("x");
  const [starter, setStarter] = useState("x"); // who opens the current round
  const [result, setResult] = useState(NO_RESULT);
  const [scores, setScores] = useState({ x: 0, o: 0, draw: 0 });
  const [showResult, setShowResult] = useState(false);
  const [soundOn, setSoundOn] = useState(readSoundPref);

  const audio = useRef({});

  const cpuSymbol = other(playerSymbol);
  const gameOver = !!result.winner;
  const isCpuTurn = screen === "game" && mode === "cpu" && !gameOver && turn === cpuSymbol;

  // ----- sound -----
  useEffect(() => {
    const move = new Audio(moveSnd);
    const win = new Audio(winSnd);
    const draw = new Audio(drawSnd);
    move.volume = 0.18;
    win.volume = 0.35;
    draw.volume = 0.25;
    audio.current = { move, win, draw };
  }, []);

  const playSound = (name) => {
    if (!soundOn) return;
    const a = audio.current[name];
    if (!a) return;
    try {
      a.currentTime = 0;
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) {
      /* ignore audio errors */
    }
  };

  const toggleSound = () => {
    setSoundOn((on) => {
      try {
        window.localStorage.setItem("gridclash-sound", on ? "off" : "on");
      } catch (e) {
        /* storage unavailable */
      }
      return !on;
    });
  };

  // ----- game actions -----
  const place = (index) => {
    if (gameOver || board[index]) return;

    const next = [...board];
    next[index] = turn;
    const res = evaluateBoard(next);

    setBoard(next);

    if (res.winner) {
      setResult(res);
      setScores((s) => ({ ...s, [res.winner]: s[res.winner] + 1 }));
      playSound(res.winner === "draw" ? "draw" : "win");
    } else {
      playSound("move");
      setTurn(other(turn));
    }
  };

  // Keep a ref to the latest `place` so the CPU timer never uses stale state.
  const placeRef = useRef(place);
  placeRef.current = place;

  const onCellClick = (i) => {
    if (isCpuTurn) return; // ignore clicks while the computer is moving
    place(i);
  };

  // CPU moves
  useEffect(() => {
    if (!isCpuTurn) return undefined;
    const t = setTimeout(() => {
      const idx = getMove(difficulty, board, cpuSymbol);
      if (idx !== -1) placeRef.current(idx);
    }, CPU_DELAY);
    return () => clearTimeout(t);
  }, [isCpuTurn, board, difficulty, cpuSymbol]);

  // Show the result modal a moment after the game ends
  useEffect(() => {
    if (!gameOver) {
      setShowResult(false);
      return undefined;
    }
    const t = setTimeout(() => setShowResult(true), result.winner === "draw" ? 350 : MODAL_DELAY);
    return () => clearTimeout(t);
  }, [gameOver, result.winner]);

  // Start a round. `opener` is the symbol that moves first.
  const startRound = (opener) => {
    setBoard(emptyBoard());
    setResult(NO_RESULT);
    setShowResult(false);
    setStarter(opener);
    setTurn(opener);
  };

  // Next round: the opener alternates so neither side always goes first.
  const nextRound = () => startRound(other(starter));

  const startGame = (nextMode, symbol = "x") => {
    setMode(nextMode);
    setPlayerSymbol(symbol);
    setScores({ x: 0, o: 0, draw: 0 });
    startRound("x");
    setScreen("game");
  };

  const handleChooseMode = (m) => {
    if (m === "cpu") setScreen("symbol");
    else startGame("pvp");
  };

  const goToMenu = () => {
    setScreen("menu");
    setBoard(emptyBoard());
    setResult(NO_RESULT);
    setShowResult(false);
  };

  const resetScores = () => {
    setScores({ x: 0, o: 0, draw: 0 });
    startRound("x");
  };

  // ----- labels -----
  const labels =
    mode === "cpu"
      ? { x: playerSymbol === "x" ? "You" : "CPU", o: playerSymbol === "o" ? "You" : "CPU" }
      : { x: "Player X", o: "Player O" };

  let status;
  if (gameOver) {
    status = result.winner === "draw" ? "It's a draw" : `${labels[result.winner]} won the round`;
  } else if (mode === "cpu") {
    status = isCpuTurn ? "CPU is thinking..." : "Your turn";
  } else {
    status = `${labels[turn]}'s turn`;
  }

  let modalTitle = "";
  let modalSub = "";
  if (result.winner === "draw") {
    modalTitle = "It's a draw";
    modalSub = "Evenly matched. Go again?";
  } else if (result.winner) {
    if (mode === "cpu") {
      const youWon = result.winner === playerSymbol;
      modalTitle = youWon ? "You win!" : "CPU wins";
      modalSub = youWon ? "Nicely played." : `Difficulty: ${difficulty}. Try again?`;
    } else {
      modalTitle = `Player ${result.winner.toUpperCase()} wins!`;
      modalSub = "Take a bow. Ready for another round?";
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1 className="logo">
          <span className="logo-grid" aria-hidden="true">
            <i /><i /><i /><i /><i /><i /><i /><i /><i />
          </span>
          Grid Clash
        </h1>
        <button
          className="icon-btn"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute sound" : "Unmute sound"}
          title={soundOn ? "Sound on" : "Sound off"}
        >
          <SoundIcon on={soundOn} />
        </button>
      </header>

      <main className="stage">
        {screen === "menu" && <ModeSelector onChooseMode={handleChooseMode} />}

        {screen === "symbol" && (
          <SymbolPicker onPick={(s) => startGame("cpu", s)} onBack={goToMenu} />
        )}

        {screen === "game" && (
          <section className="game" aria-label="Game">
            <div className="mode-row">
              <span className="mode-pill">
                {mode === "cpu" ? "Player vs CPU" : "Player vs Player"}
              </span>
              {mode === "cpu" && (
                <DifficultySelector difficulty={difficulty} setDifficulty={setDifficulty} />
              )}
            </div>

            <Scoreboard scores={scores} turn={turn} gameOver={gameOver} labels={labels} />

            <p className={`status ${isCpuTurn ? "thinking" : ""}`} role="status" aria-live="polite">
              {!gameOver && <Mark symbol={turn} className="mini inline" />}
              {status}
            </p>

            <GameBoard
              board={board}
              onCellClick={onCellClick}
              winLine={result.line}
              locked={gameOver || isCpuTurn}
            />

            <div className="controls">
              <button
                className="btn btn-primary"
                onClick={gameOver ? nextRound : () => startRound(starter)}
              >
                {gameOver ? "Next round" : "Restart round"}
              </button>
              <button className="btn btn-ghost" onClick={resetScores}>Reset scores</button>
              <button className="btn btn-ghost" onClick={goToMenu}>Menu</button>
            </div>
          </section>
        )}
      </main>

      <WinnerModal
        winner={screen === "game" && showResult ? result.winner : ""}
        title={modalTitle}
        subtitle={modalSub}
        onPlayAgain={nextRound}
        onMenu={goToMenu}
        onClose={() => setShowResult(false)}
      />
    </div>
  );
}