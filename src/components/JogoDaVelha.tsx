import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RotateCcw, Cpu, Users, Award, X, Circle } from "lucide-react";

type Player = "X" | "O" | null;
type Board = Player[];

export default function JogoDaVelha() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [gameMode, setGameMode] = useState<"vs-ai" | "2p">("vs-ai");
  const [winner, setWinner] = useState<Player | "Draw">(null);
  const [winningLine, setWinningLine] = useState<number[] | null>(null);
  const [scores, setScores] = useState({ x: 0, o: 0, draws: 0 });

  const checkWinner = useCallback((currentBoard: Board) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6],             // diagonals
    ];

    for (const [a, b, c] of lines) {
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return { winner: currentBoard[a], line: [a, b, c] };
      }
    }

    if (currentBoard.every((cell) => cell !== null)) {
      return { winner: "Draw" as const, line: null };
    }

    return null;
  }, []);

  const makeMove = useCallback((index: number, player: "X" | "O") => {
    setBoard((prev) => {
      const nextBoard = [...prev];
      nextBoard[index] = player;
      
      const result = checkWinner(nextBoard);
      if (result) {
        if (result.winner === "Draw") {
          setWinner("Draw");
          setScores((s) => ({ ...s, draws: s.draws + 1 }));
        } else {
          setWinner(result.winner);
          setWinningLine(result.line);
          setScores((s) => ({
            ...s,
            x: result.winner === "X" ? s.x + 1 : s.x,
            o: result.winner === "O" ? s.o + 1 : s.o,
          }));
        }
      }
      return nextBoard;
    });
    setIsXNext(player === "O");
  }, [checkWinner]);

  // AI Move logic
  useEffect(() => {
    if (gameMode === "vs-ai" && !isXNext && !winner) {
      const timer = setTimeout(() => {
        const availableIndexes = board
          .map((cell, i) => (cell === null ? i : null))
          .filter((v): v is number => v !== null);

        if (availableIndexes.length > 0) {
          // AI checks for winning move, then block user move, then random
          const aiPlayer = "O";
          const humanPlayer = "X";
          
          const findBestMove = (player: "X" | "O") => {
            const lines = [
              [0, 1, 2], [3, 4, 5], [6, 7, 8],
              [0, 3, 6], [1, 4, 7], [2, 5, 8],
              [0, 4, 8], [2, 4, 6],
            ];
            for (const [a, b, c] of lines) {
              const vals = [board[a], board[b], board[c]];
              if (vals.filter(v => v === player).length === 2 && vals.filter(v => v === null).length === 1) {
                if (board[a] === null) return a;
                if (board[b] === null) return b;
                if (board[c] === null) return c;
              }
            }
            return null;
          };

          const winningMove = findBestMove(aiPlayer);
          const blockingMove = findBestMove(humanPlayer);
          
          let aiChoice = availableIndexes[0];
          if (winningMove !== null) {
            aiChoice = winningMove;
          } else if (blockingMove !== null) {
            aiChoice = blockingMove;
          } else {
            // Prefer center if available
            if (board[4] === null) {
              aiChoice = 4;
            } else {
              aiChoice = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
            }
          }

          makeMove(aiChoice, "O");
        }
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [gameMode, isXNext, board, winner, makeMove]);

  const handleCellClick = (index: number) => {
    if (board[index] || winner || (gameMode === "vs-ai" && !isXNext)) return;
    const currentPlayer = isXNext ? "X" : "O";
    makeMove(index, currentPlayer);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
  };

  const resetAll = () => {
    resetGame();
    setScores({ x: 0, o: 0, draws: 0 });
  };

  return (
    <div className="flex flex-col h-full justify-between p-1">
      {/* Game Header */}
      <div className="flex justify-between items-center bg-jet-black/40 min-h-[50px] p-2 rounded-md border border-brand-border/40">
        <div className="flex gap-2">
          <button
            onClick={() => {
              setGameMode("vs-ai");
              resetGame();
            }}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-sm transition-all ${
              gameMode === "vs-ai"
                ? "bg-strong-cyan text-jet-black font-bold"
                : "bg-transparent text-mint-cream/60 hover:text-mint-cream"
            }`}
          >
            <Cpu className="w-3 h-3" />
            vs IA
          </button>
          <button
            onClick={() => {
              setGameMode("2p");
              resetGame();
            }}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-sm transition-all ${
              gameMode === "2p"
                ? "bg-strong-cyan text-jet-black font-bold"
                : "bg-transparent text-mint-cream/60 hover:text-mint-cream"
            }`}
          >
            <Users className="w-3 h-3" />
            2 Players
          </button>
        </div>

        <button
          onClick={resetGame}
          className="p-1.5 text-mint-cream/60 hover:text-grapefruit-pink rounded-md transition-colors"
          title="Reiniciar partida"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Grid container */}
      <div className="my-3 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-2 w-full max-w-[280px] aspect-square">
          {board.map((cell, index) => {
            const isWinningCell = winningLine?.includes(index);
            return (
              <button
                key={index}
                onClick={() => handleCellClick(index)}
                disabled={!!cell || !!winner}
                className={`relative flex items-center justify-center aspect-square rounded bg-dark-surface border transition-all duration-300 ${
                  isWinningCell
                    ? "border-strong-cyan bg-strong-cyan/10 shadow-[0_0_15px_rgba(78,205,196,0.2)]"
                    : cell
                    ? "border-brand-border/40"
                    : "border-brand-border/20 hover:border-strong-cyan/40 hover:bg-dark-card"
                }`}
              >
                <AnimatePresence mode="popLayout">
                  {cell && (
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 18 }}
                      className="w-10 h-10 flex items-center justify-center"
                    >
                      {cell === "X" ? (
                        <X className="w-8 h-8 text-strong-cyan stroke-[2.5]" />
                      ) : (
                        <Circle className="w-7 h-7 text-grapefruit-pink stroke-[2.5]" />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>

      {/* Score and Turn Panel */}
      <div className="bg-dark-card/60 p-2.5 rounded border border-brand-border/30">
        <div className="flex justify-between items-center text-xs font-mono text-brand-gray mb-2">
          <span>PLACAR</span>
          <button
            onClick={resetAll}
            className="text-[10px] text-grapefruit-pink/70 hover:text-grapefruit-pink transition-colors"
          >
            Zerar Placar
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1 text-center font-mono">
          <div className="p-1 px-1.5 rounded bg-jet-black/30 border border-brand-border/10">
            <div className="text-[10px] text-brand-gray">X (Você)</div>
            <div className="text-sm font-bold text-strong-cyan">{scores.x}</div>
          </div>
          <div className="p-1 px-1.5 rounded bg-jet-black/30 border border-brand-border/10">
            <div className="text-[10px] text-brand-gray">Velha</div>
            <div className="text-sm font-bold text-mint-cream">{scores.draws}</div>
          </div>
          <div className="p-1 px-1.5 rounded bg-jet-black/30 border border-brand-border/10">
            <div className="text-[10px] text-brand-gray">
              {gameMode === "vs-ai" ? "O (IA)" : "O (Player 2)"}
            </div>
            <div className="text-sm font-bold text-grapefruit-pink">{scores.o}</div>
          </div>
        </div>

        {/* Action Status banner */}
        <div className="mt-2 text-center h-[20px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {winner ? (
              <motion.div
                key={winner}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-1.5 text-xs font-mono font-bold"
              >
                <Award className="w-3.5 h-3.5 text-strong-cyan animate-pulse" />
                {winner === "Draw" ? (
                  <span className="text-mint-cream">Deu Velha!</span>
                ) : (
                  <span className={winner === "X" ? "text-strong-cyan" : "text-grapefruit-pink"}>
                    {winner === "X" ? "Jogador X venceu!" : "Jogador O venceu!"}
                  </span>
                )}
              </motion.div>
            ) : (
              <motion.span
                key={isXNext ? "x-turn" : "o-turn"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs font-mono text-mint-cream/80"
              >
                Vez do:{" "}
                <b className={isXNext ? "text-strong-cyan" : "text-grapefruit-pink"}>
                  {isXNext ? "Jogador X" : gameMode === "vs-ai" ? "IA (O)..." : "Jogador O"}
                </b>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
