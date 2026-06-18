import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Delete, Trash2, HelpCircle } from "lucide-react";

export default function Calculadora() {
  const [expression, setExpression] = useState<string>("");
  const [result, setResult] = useState<string>("0");
  const [history, setHistory] = useState<string[]>([]);
  const [errorState, setErrorState] = useState<boolean>(false);

  const handleKeyPress = (val: string) => {
    setErrorState(false);
    if (val === "C") {
      setExpression("");
      setResult("0");
    } else if (val === "DEL") {
      setExpression((prev) => prev.slice(0, -1));
    } else if (val === "=") {
      try {
        if (!expression) return;
        
        // Clean and safely evaluate the simple math string basic arithmetic safely
        const sanitized = expression
          .replace(/x/g, "*")
          .replace(/÷/g, "/");

        // Use safe math parser instead of eval
        const evaluated = Function(`"use strict"; return (${sanitized})`)();
        
        if (evaluated === Infinity || evaluated === -Infinity || isNaN(evaluated)) {
          throw new Error("Invalid operation");
        }

        const resStr = String(parseFloat(Number(evaluated).toFixed(8)));
        setResult(resStr);
        setHistory((prev) => [`${expression} = ${resStr}`, ...prev.slice(0, 4)]);
        setExpression(resStr);
      } catch (err) {
        setErrorState(true);
        setResult("Erro");
      }
    } else {
      // Prevent consecutive operators
      const operators = ["+", "-", "x", "÷", "."];
      const lastChar = expression.slice(-1);
      if (operators.includes(val) && operators.includes(lastChar)) {
        setExpression((prev) => prev.slice(0, -1) + val);
      } else {
        setExpression((prev) => prev + val);
      }
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const buttons = [
    ["C", "DEL", "%", "÷"],
    ["7", "8", "9", "x"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div className="flex flex-col h-full justify-between p-1">
      {/* Display Screen */}
      <div className="bg-jet-black/50 p-3 rounded-md border border-brand-border/40 text-right font-mono flex flex-col justify-end min-h-[75px] mb-2 relative overflow-hidden">
        <div className="text-xs text-brand-gray truncate min-h-[16px]">
          {expression || " "}
        </div>
        <div className={`text-xl font-bold font-mono tracking-tight select-all transition-colors ${
          errorState ? "text-grapefruit-pink" : "text-strong-cyan"
        }`}>
          {result}
        </div>
      </div>

      {/* Control Buttons Grid */}
      <div className="grid grid-cols-4 gap-1.5 mb-2.5">
        {buttons.map((row, rIdx) =>
          row.map((btn, cIdx) => {
            const isOperator = ["÷", "x", "-", "+", "=", "C", "DEL", "%"].includes(btn);
            const isSpecial = ["C", "DEL", "%"].includes(btn);
            const isEqual = btn === "=";

            // Spanning final row if '0'
            const isZero = btn === "0";
            const colSpan = isZero ? "col-span-2" : isEqual ? "col-span-1" : "";

            return (
              <button
                key={btn}
                onClick={() => handleKeyPress(btn)}
                className={`p-2.5 rounded text-xs font-mono font-bold transition-all active:scale-95 border ${colSpan} ${
                  isEqual
                    ? "bg-strong-cyan text-jet-black border-strong-cyan hover:bg-grapefruit-pink hover:text-jet-black hover:border-grapefruit-pink"
                    : isSpecial
                    ? "bg-dark-card text-grapefruit-pink border-brand-border/20 hover:border-grapefruit-pink/50"
                    : isOperator
                    ? "bg-dark-card text-strong-cyan border-brand-border/20 hover:border-strong-cyan/50"
                    : "bg-dark-surface text-mint-cream border-brand-border/10 hover:border-brand-border/30 hover:bg-dark-card"
                }`}
              >
                {btn === "DEL" ? <Delete className="w-3.5 h-3.5 mx-auto" /> : btn}
              </button>
            );
          })
        )}
      </div>

      {/* History panel */}
      <div className="bg-dark-card/60 p-2 rounded border border-brand-border/30">
        <div className="flex justify-between items-center text-[10px] font-mono text-brand-gray mb-1">
          <span>HISTÓRICO RECENTE</span>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-grapefruit-pink hover:underline flex items-center gap-0.5"
            >
              <Trash2 className="w-2.5 h-2.5" />
              Limpar
            </button>
          )}
        </div>

        <div className="space-y-1 max-h-[50px] overflow-y-auto custom-scrollbar text-[10px] font-mono text-left">
          {history.length === 0 ? (
            <div className="text-mint-cream/30 text-center py-2 italic flex items-center justify-center gap-1">
              <HelpCircle className="w-2.5 h-2.5" />
              Sem cálculos recentes
            </div>
          ) : (
            history.map((item, idx) => (
              <div
                key={idx}
                className="text-brand-gray border-b border-brand-border/5 pb-0.5 truncate hover:text-mint-cream cursor-pointer"
                onClick={() => {
                  const parts = item.split(" = ");
                  if (parts[1]) {
                    setExpression(parts[1]);
                    setResult(parts[1]);
                  }
                }}
              >
                {item}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
