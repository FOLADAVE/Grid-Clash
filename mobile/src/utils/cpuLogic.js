// src/utils/cpuLogic.js
// Pure game helpers. Board is an array of 9 cells: "" | "x" | "o".

export const WIN_PATTERNS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

/** Returns { winner: "x"|"o"|"draw"|"", line: number[] } for a board. */
export function evaluateBoard(board) {
  for (const line of WIN_PATTERNS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (!board.includes("")) return { winner: "draw", line: [] };
  return { winner: "", line: [] };
}

const other = (symbol) => (symbol === "x" ? "o" : "x");

const emptyCells = (board) =>
  board.reduce((acc, v, i) => (v === "" ? [...acc, i] : acc), []);

/** Index that completes a line for `player`, or null. */
export function findImmediateMove(board, player) {
  for (const line of WIN_PATTERNS) {
    const vals = line.map((i) => board[i]);
    const empty = vals.indexOf("");
    if (empty !== -1 && vals.filter((v) => v === player).length === 2) {
      return line[empty];
    }
  }
  return null;
}

export function getRandomMove(board) {
  const empties = emptyCells(board);
  if (!empties.length) return -1;
  return empties[Math.floor(Math.random() * empties.length)];
}

/** Medium: win if possible, block if necessary, otherwise random. */
export function getMediumMove(board, cpu) {
  const win = findImmediateMove(board, cpu);
  if (win !== null) return win;
  const block = findImmediateMove(board, other(cpu));
  if (block !== null) return block;
  return getRandomMove(board);
}

// Minimax with depth scoring: prefers faster wins and slower losses.
function minimax(board, turn, cpu, depth) {
  const { winner } = evaluateBoard(board);
  if (winner === cpu) return 10 - depth;
  if (winner === other(cpu)) return depth - 10;
  if (winner === "draw") return 0;

  const isCpuTurn = turn === cpu;
  let best = isCpuTurn ? -Infinity : Infinity;
  for (const i of emptyCells(board)) {
    board[i] = turn;
    const score = minimax(board, other(turn), cpu, depth + 1);
    board[i] = "";
    best = isCpuTurn ? Math.max(best, score) : Math.min(best, score);
  }
  return best;
}

/** Hard: perfect play. Picks randomly among equally good moves. */
export function getHardMove(board, cpu) {
  const empties = emptyCells(board);
  if (!empties.length) return -1;
  // The very first move: any corner or the centre is optimal, skip the search.
  if (empties.length === 9) return [0, 2, 4, 6, 8][Math.floor(Math.random() * 5)];

  const work = [...board];
  let bestScore = -Infinity;
  let bestMoves = [];
  for (const i of empties) {
    work[i] = cpu;
    const score = minimax(work, other(cpu), cpu, 1);
    work[i] = "";
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [i];
    } else if (score === bestScore) {
      bestMoves.push(i);
    }
  }
  return bestMoves[Math.floor(Math.random() * bestMoves.length)];
}

/**
 * getMove(difficulty, board, cpuSymbol)
 * difficulty: "easy" | "medium" | "hard"
 * cpuSymbol: "x" | "o"
 */
export function getMove(difficulty, board, cpuSymbol = "o") {
  if (difficulty === "hard") return getHardMove(board, cpuSymbol);
  if (difficulty === "medium") return getMediumMove(board, cpuSymbol);
  return getRandomMove(board);
}