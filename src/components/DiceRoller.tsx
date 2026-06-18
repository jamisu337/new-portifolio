import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dices, RotateCcw, HelpCircle } from "lucide-react";

interface RollResult {
  dieType: string;
  value: number;
  timestamp: string;
}

export default function DiceRoller() {
  const [currentDie, setCurrentDie] = useState<number>(6); // d6 initial
  const [rollValue, setRollValue] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [history, setHistory] = useState<RollResult[]>([]);

  const dieTypes = [4, 6, 8, 10, 12, 20];

  const rollDice = (sides: number) => {
    setIsRolling(true);
    setRollValue(null);

    // Simulate progressive rolling values for dramatic impact
    let tickCount = 0;
    const interval = setInterval(() => {
      setRollValue(Math.floor(Math.random() * sides) + 1);
      tickCount++;
      if (tickCount > 8) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * sides) + 1;
        setRollValue(finalValue);
        setIsRolling(false);
        setHistory((prev) => [
          {
            dieType: `D${sides}`,
            value: finalValue,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          },
          ...prev.slice(0, 5),
        ]);
      }
    }, 80);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="flex flex-col h-full justify-between p-1">
      {/* Die selector banner */}
      <div className="grid grid-cols-6 gap-1 bg-jet-black/30 p-1.5 rounded border border-brand-border/40 mb-2">
        {dieTypes.map((sides) => (
          <button
            key={sides}
            onClick={() => {
              setCurrentDie(sides);
              setRollValue(null);
            }}
            disabled={isRolling}
            className={`py-1 text-xs font-mono font-bold rounded transition-all ${
              currentDie === sides
                ? "bg-strong-cyan text-jet-black"
                : "text-mint-cream/60 hover:text-mint-cream hover:bg-dark-card"
            }`}
          >
            d{sides}
          </button>
        ))}
      </div>

      {/* Main Simulation Viewport */}
      <div className="my-2 flex-grow flex flex-col items-center justify-center min-h-[140px] relative bg-dark-surface/40 rounded border border-brand-border/10 p-4">
        <AnimatePresence mode="popLayout">
          {isRolling ? (
            <motion.div
              key="rolling"
              initial={{ rotate: 0, scale: 0.8 }}
              animate={{ rotate: 360, scale: [1, 1.2, 1] }}
              exit={{ scale: 0.8 }}
              transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
              className="w-16 h-16 border-2 border-dashed border-strong-cyan flex items-center justify-center rounded-lg shadow-[0_0_15px_rgba(78,205,196,0.1)]"
            >
              <Dices className="w-8 h-8 text-strong-cyan animate-pulse" />
            </motion.div>
          ) : (
            <motion.div
              key="rolled"
              initial={{ scale: 0.5, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 15 }}
              onClick={() => rollDice(currentDie)}
              className="flex flex-col items-center justify-center cursor-pointer group"
            >
              <div className="relative w-20 h-20 bg-dark-card border-2 border-brand-border/60 hover:border-strong-cyan rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 transform group-hover:scale-105 active:scale-95 group-hover:rotate-6">
                <span className="text-3xl font-mono font-black text-strong-cyan select-none">
                  {rollValue !== null ? rollValue : "?"}
                </span>

                <div className="absolute top-1 right-2 text-[8px] font-mono text-brand-gray/60 uppercase">
                  D{currentDie}
                </div>
              </div>
              <span className="text-[10px] font-mono text-brand-gray mt-2 group-hover:text-strong-cyan transition-colors">
                {rollValue !== null ? "Clique para Re-jogar" : "Clique para Lançar"}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Roll History logs */}
      <div className="bg-dark-card/60 p-2 rounded border border-brand-border/30">
        <div className="flex justify-between items-center text-[10px] font-mono text-brand-gray mb-1">
          <span>HISTÓRICO</span>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-grapefruit-pink hover:underline"
            >
              Zerar log
            </button>
          )}
        </div>

        <div className="space-y-1.5 max-h-[55px] overflow-y-auto custom-scrollbar text-[10px] font-mono text-left">
          {history.length === 0 ? (
            <div className="text-mint-cream/30 text-center py-2.5 italic flex items-center justify-center gap-1">
              <HelpCircle className="w-2.5 h-2.5" />
              Nenhum dado lançado ainda
            </div>
          ) : (
            history.map((item, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center text-brand-gray border-b border-brand-border/5 pb-0.5"
              >
                <span>
                  Lançamento de <b className="text-strong-cyan">{item.dieType}</b>
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-black text-mint-cream bg-jet-black/50 px-1 rounded">
                    {item.value}
                  </span>
                  <span className="text-[8px] opacity-60">{item.timestamp}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
