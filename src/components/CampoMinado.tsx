import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flag, Compass, Bomb, RotateCcw, AlertTriangle, Smile, Frown, Trophy } from "lucide-react";

interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

const ROWS = 8;
const COLS = 8;
const MINES = 10;

export default function CampoMinado() {
  const [board, setBoard] = useState<Cell[][]>([]);
  const [gameStatus, setGameStatus] = useState<"idle" | "playing" | "won" | "lost">("idle");
  const [minesRemaining, setMinesRemaining] = useState(MINES);

  // Initialize Board
  const initializeBoard = () => {
    // 1. Create empty board
    const emptyBoard: Cell[][] = Array(ROWS)
      .fill(null)
      .map((_, row) =>
        Array(COLS)
          .fill(null)
          .map((_, col) => ({
            row,
            col,
            isMine: false,
            isRevealed: false,
            isFlagged: false,
            neighborMines: 0,
          }))
      );

    // 2. Randomly plant mines
    let minesPlanted = 0;
    while (minesPlanted < MINES) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      if (!emptyBoard[r][c].isMine) {
        emptyBoard[r][c].isMine = true;
        minesPlanted++;
      }
    }

    // 3. Calculate neighbor mine values
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!emptyBoard[r][c].isMine) {
          let mineCount = 0;
          // Loop 3x3 surrounding
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
                if (emptyBoard[nr][nc].isMine) {
                  mineCount++;
                }
              }
            }
          }
          emptyBoard[r][c].neighborMines = mineCount;
        }
      }
    }

    setBoard(emptyBoard);
    setGameStatus("playing");
    setMinesRemaining(MINES);
  };

  useEffect(() => {
    initializeBoard();
  }, []);

  // Reveal Cell recursively
  const revealCell = (r: number, c: number, currentBoard: Cell[][]) => {
    if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
    const cell = currentBoard[r][c];
    if (cell.isRevealed || cell.isFlagged) return;

    cell.isRevealed = true;

    if (cell.neighborMines === 0 && !cell.isMine) {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          revealCell(r + dr, c + dc, currentBoard);
        }
      }
    }
  };

  const handleCellClick = (r: number, c: number) => {
    if (gameStatus !== "playing") return;
    
    const nextBoard = [...board.map((row) => [...row])];
    const cell = nextBoard[r][c];

    if (cell.isFlagged || cell.isRevealed) return;

    // Hit a mine
    if (cell.isMine) {
      // Reveal all mines is game over
      nextBoard.forEach((row) =>
        row.forEach((cellItem) => {
          if (cellItem.isMine) cellItem.isRevealed = true;
        })
      );
      setBoard(nextBoard);
      setGameStatus("lost");
      return;
    }

    // Reveal cell recursively
    revealCell(r, c, nextBoard);

    // Check Win State
    let nonMineCountRemaining = 0;
    nextBoard.forEach((row) =>
      row.forEach((cellItem) => {
        if (!cellItem.isMine && !cellItem.isRevealed) {
          nonMineCountRemaining++;
        }
      })
    );

    setBoard(nextBoard);

    if (nonMineCountRemaining === 0) {
      setGameStatus("won");
    }
  };

  const handleRightClick = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameStatus !== "playing") return;

    const nextBoard = [...board.map((row) => [...row])];
    const cell = nextBoard[r][c];

    if (cell.isRevealed) return;

    cell.isFlagged = !cell.isFlagged;
    setBoard(nextBoard);
    setMinesRemaining((prev) => (cell.isFlagged ? prev - 1 : prev + 1));
  };

  const getNumberColorClass = (count: number) => {
    switch (count) {
      case 1: return "text-strong-cyan";
      case 2: return "text-emerald-400";
      case 3: return "text-grapefruit-pink";
      case 4: return "text-indigo-400";
      case 5: return "text-amber-400";
      default: return "text-fuchsia-400";
    }
  };

  return (
    <div className="flex flex-col h-full justify-between p-1">
      {/* HUD Info */}
      <div className="flex justify-between items-center bg-jet-black/40 p-2 rounded border border-brand-border/40">
        <div className="flex items-center gap-1.5 text-xs font-mono text-brand-gray">
          <Bomb className="w-3.5 h-3.5 text-grapefruit-pink animate-pulse" />
          <span>MINAS:</span>
          <b className="text-grapefruit-pink ml-0.5 font-bold">{minesRemaining}</b>
        </div>

        {/* Emotion status face */}
        <button
          onClick={initializeBoard}
          className="p-1 px-2.5 rounded bg-dark-card hover:bg-strong-cyan/20 border border-brand-border/30 hover:border-strong-cyan transition-all flex items-center gap-1.5"
          title="Reiniciar partida"
        >
          {gameStatus === "won" ? (
            <Trophy className="w-4 h-4 text-strong-cyan animate-bounce" />
          ) : gameStatus === "lost" ? (
            <Frown className="w-4 h-4 text-grapefruit-pink" />
          ) : (
            <Smile className="w-4 h-4 text-strong-cyan" />
          )}
          <span className="text-[10px] font-mono text-mint-cream/80 uppercase">Novo</span>
        </button>

        <button
          onClick={initializeBoard}
          className="p-1 text-mint-cream/60 hover:text-strong-cyan transition-colors"
          title="Reiniciar"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Grid Canvas */}
      <div className="my-3 flex items-center justify-center">
        <div className="grid grid-cols-8 gap-1.5 w-full max-w-[280px]">
          {board.map((row) =>
            row.map((cell) => {
              const { row: r, col: c, isRevealed, isMine, isFlagged, neighborMines } = cell;
              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => handleCellClick(r, c)}
                  onContextMenu={(e) => handleRightClick(e, r, c)}
                  className={`aspect-square w-full rounded flex items-center justify-center text-xs font-mono font-bold border transition-all duration-200 select-none ${
                    isRevealed
                      ? isMine
                        ? "bg-grapefruit-pink/20 border-grapefruit-pink animate-bounce text-grapefruit-pink"
                        : "bg-jet-black/60 border-brand-border/10 cursor-default"
                      : "bg-dark-surface border-brand-border/30 hover:border-strong-cyan hover:bg-dark-card active:scale-95"
                  }`}
                >
                  <AnimatePresence mode="popLayout">
                    {isRevealed ? (
                      isMine ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                        >
                          <Bomb className="w-3.5 h-3.5 stroke-[2.5]" />
                        </motion.div>
                      ) : neighborMines > 0 ? (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className={getNumberColorClass(neighborMines)}
                        >
                          {neighborMines}
                        </motion.span>
                      ) : null
                    ) : isFlagged ? (
                      <motion.div
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0 }}
                        className="text-grapefruit-pink"
                      >
                        <Flag className="w-3 h-3 fill-grapefruit-pink" />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Footer Instructions / status message */}
      <div className="bg-dark-card/60 p-2 rounded border border-brand-border/30 text-center h-[52px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {gameStatus === "lost" ? (
            <motion.div
              key="lost"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-grapefruit-pink flex items-center justify-center gap-1.5 font-mono text-xs font-bold"
            >
              <AlertTriangle className="w-4 h-4 fill-grapefruit-pink/20 stroke-[2]" />
              Explodiu! Game Over!
            </motion.div>
          ) : gameStatus === "won" ? (
            <motion.div
              key="won"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-strong-cyan flex items-center justify-center gap-1.5 font-mono text-xs font-bold"
            >
              <Trophy className="w-4 h-4 fill-strong-cyan/20 text-strong-cyan animate-bounce" />
              Parabéns! Campo Limpo!
            </motion.div>
          ) : (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[11px] font-mono text-brand-gray flex flex-col items-center leading-tight justify-center"
            >
              <span>Clique para Revelar.</span>
              <span className="text-[10px] opacity-75 mt-0.5">Segure / Clique Direito para adicionar Flag 🚩</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
