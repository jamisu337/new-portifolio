import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Palette, Hourglass, CheckCircle2, AlertTriangle, Copy, Check } from "lucide-react";

export default function SandboxHub() {
  const [activeTab, setActiveTab] = useState<"animations" | "contrast" | "loaders">("animations");
  const [isCopied, setIsCopied] = useState<string | null>(null);

  // Tab 1: Animations State
  const [animDuration, setAnimDuration] = useState<number>(0.8);
  const [animType, setAnimType] = useState<"spring" | "tween" | "bounce">("spring");
  const [playTrigger, setPlayTrigger] = useState<number>(0);

  // Tab 2: Contrast Tester State
  const [bgColor, setBgColor] = useState<string>("#0e141a");
  const [textColor, setTextColor] = useState<string>("#4ecdc4");

  // Tab 3: CSS Loaders State
  const loaderPresets = [
    {
      name: "Minimalist Pulse",
      css: `.loader-pulse {\n  width: 32px;\n  height: 32px;\n  border-radius: 50%;\n  background: #4ecdc4;\n  animation: pulse 1s infinite alternate;\n}\n@keyframes pulse {\n  from { transform: scale(0.6); opacity: 0.4; }\n  to { transform: scale(1.2); opacity: 1; }\n}`,
      html: `<div class="loader-pulse"></div>`
    },
    {
      name: "Duo Ring",
      css: `.loader-ring {\n  width: 32px;\n  height: 32px;\n  border: 3px solid rgba(78, 205, 196, 0.1);\n  border-top-color: #ff6b6b;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}\n@keyframes spin {\n  to { transform: rotate(360deg); }\n}`,
      html: `<div class="loader-ring"></div>`
    },
    {
      name: "Glitch Block",
      css: `.loader-block {\n  width: 20px;\n  height: 20px;\n  background: #4ecdc4;\n  animation: glitch 1.2s infinite ease-in-out;\n}\n@keyframes glitch {\n  0% { transform: scaleY(1); }\n  50% { transform: scaleY(0.2) scaleX(1.5); background: #ff6b6b; }\n  100% { transform: scaleY(1); }\n}`,
      html: `<div class="loader-block"></div>`
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(id);
    setTimeout(() => setIsCopied(null), 2000);
  };

  // Contrast Calculation Helper (Subtle math approximation for hex colors contrast ratio)
  const hexToRgb = (hex: string) => {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 0, b: 0 };
  };

  const getLuminance = (rgb: { r: number; g: number; b: number }) => {
    const a = [rgb.r, rgb.g, rgb.b].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
  };

  const c_ratio = () => {
    const rgb1 = hexToRgb(bgColor);
    const rgb2 = hexToRgb(textColor);
    const l1 = getLuminance(rgb1);
    const l2 = getLuminance(rgb2);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    return parseFloat(ratio.toFixed(1));
  };

  const ratioVal = c_ratio();
  const passesAA = ratioVal >= 4.5;
  const passesAAA = ratioVal >= 7.0;

  return (
    <div className="flex flex-col h-full justify-between p-1">
      {/* Tab Selectors */}
      <div className="grid grid-cols-3 gap-1 bg-jet-black/30 p-1 rounded border border-brand-border/40 mb-3">
        <button
          onClick={() => setActiveTab("animations")}
          className={`flex items-center justify-center gap-1.5 py-1 text-[11px] font-mono font-medium rounded transition-all ${
            activeTab === "animations" ? "bg-strong-cyan text-jet-black" : "text-mint-cream/60 hover:text-mint-cream"
          }`}
        >
          <Sparkles className="w-3 h-3" />
          Motion
        </button>
        <button
          onClick={() => setActiveTab("contrast")}
          className={`flex items-center justify-center gap-1.5 py-1 text-[11px] font-mono font-medium rounded transition-all ${
            activeTab === "contrast" ? "bg-strong-cyan text-jet-black" : "text-mint-cream/60 hover:text-mint-cream"
          }`}
        >
          <Palette className="w-3 h-3" />
          Contrast
        </button>
        <button
          onClick={() => setActiveTab("loaders")}
          className={`flex items-center justify-center gap-1.5 py-1 text-[11px] font-mono font-medium rounded transition-all ${
            activeTab === "loaders" ? "bg-strong-cyan text-jet-black" : "text-mint-cream/60 hover:text-mint-cream"
          }`}
        >
          <Hourglass className="w-3 h-3" />
          Loaders
        </button>
      </div>

      {/* Main Sandbox Workspace */}
      <div className="flex-grow flex flex-col justify-center min-h-[160px] bg-dark-surface/40 p-3 rounded border border-brand-border/10 mb-3 overflow-hidden">
        {activeTab === "animations" && (
          <div className="flex flex-col gap-3">
            <div className="flex justify-around items-center h-[70px]">
              <motion.div
                key={playTrigger}
                animate={{
                  y: [0, -35, 0],
                  scale: animType === "bounce" ? [1, 1.2, 0.9, 1.1, 1] : [1, 1],
                  rotate: animType === "spring" ? [0, 45, 0] : [0, 360],
                }}
                transition={{
                  duration: animDuration,
                  type: animType === "bounce" ? "tween" : animType,
                  bounce: animType === "spring" ? 0.6 : undefined,
                }}
                className="w-10 h-10 bg-strong-cyan rounded-md shadow-lg flex items-center justify-center text-jet-black font-extrabold"
              >
                ✦
              </motion.div>

              <motion.div
                key={`second-${playTrigger}`}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: animDuration * 1.2,
                  type: animType,
                }}
                className="w-10 h-10 border-2 border-grapefruit-pink rounded-full flex items-center justify-center font-bold text-grapefruit-pink"
              >
                ●
              </motion.div>
            </div>

            {/* Slider Controls */}
            <div className="space-y-1.5 text-[10px] font-mono text-left">
              <div className="flex justify-between text-brand-gray">
                <span>Duração: {animDuration}s</span>
                <span>Estilo</span>
              </div>
              <div className="flex gap-3 items-center">
                <input
                  type="range"
                  min="0.2"
                  max="2.5"
                  step="0.1"
                  value={animDuration}
                  onChange={(e) => setAnimDuration(parseFloat(e.target.value))}
                  className="w-1/2 accent-strong-cyan-500 bg-jet-black/50 h-1 rounded"
                />

                <div className="flex gap-1 w-1/2">
                  {(["spring", "tween", "bounce"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setAnimType(t)}
                      className={`flex-1 py-0.5 text-[9px] border font-bold uppercase rounded ${
                        animType === t
                          ? "bg-mint-cream text-jet-black border-mint-cream"
                          : "border-brand-border/20 text-brand-gray hover:text-mint-cream"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setPlayTrigger((p) => p + 1)}
                className="w-full mt-1.5 py-1 text-[11px] font-bold bg-dark-card border border-brand-border/40 hover:border-strong-cyan text-strong-cyan rounded hover:bg-strong-cyan/10 transition-colors"
              >
                Disparar Animação
              </button>
            </div>
          </div>
        )}

        {activeTab === "contrast" && (
          <div className="flex flex-col gap-2">
            {/* Color inputs */}
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-left">
              <div>
                <span className="text-brand-gray block mb-1">Fundo (BG)</span>
                <div className="flex gap-1 items-center">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-6 h-6 border-0 p-0 rounded cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={bgColor}
                    maxLength={7}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="flex-1 bg-jet-black/50 border border-brand-border/30 rounded px-1 py-0.5 uppercase text-mint-cream text-center"
                  />
                </div>
              </div>

              <div>
                <span className="text-brand-gray block mb-1">Texto / Accent</span>
                <div className="flex gap-1 items-center">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-6 h-6 border-0 p-0 rounded cursor-pointer bg-transparent"
                  />
                  <input
                    type="text"
                    value={textColor}
                    maxLength={7}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="flex-1 bg-jet-black/50 border border-brand-border/30 rounded px-1 py-0.5 uppercase text-mint-cream text-center"
                  />
                </div>
              </div>
            </div>

            {/* Preview text */}
            <div
              style={{ backgroundColor: bgColor }}
              className="my-1.5 p-2 rounded border border-brand-border/10 flex flex-col justify-center items-center h-[50px] transition-colors"
            >
              <span style={{ color: textColor }} className="text-xs font-mono font-bold">
                Preview de Contraste
              </span>
              <span className="text-[9px] opacity-70" style={{ color: textColor }}>
                Texto secundário elegível.
              </span>
            </div>

            {/* Contrast Score Hud */}
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-brand-gray">
                Razão: <b className="text-mint-cream">{ratioVal}:1</b>
              </span>

              <div className="flex gap-1.5">
                <span
                  className={`flex items-center gap-0.5 font-bold p-0.5 px-1.5 rounded ${
                    passesAA ? "bg-emerald-500/20 text-emerald-400" : "bg-grapefruit-pink/20 text-grapefruit-pink"
                  }`}
                >
                  {passesAA ? <CheckCircle2 className="w-2.5 h-2.5" /> : <AlertTriangle className="w-2.5 h-2.5" />}
                  AA
                </span>
                <span
                  className={`flex items-center gap-0.5 font-bold p-0.5 px-1.5 rounded ${
                    passesAAA ? "bg-emerald-500/20 text-emerald-400" : "bg-brand-gray/20 text-brand-gray"
                  }`}
                >
                  {passesAAA ? <CheckCircle2 className="w-2.5 h-2.5" /> : <AlertTriangle className="w-2.5 h-2.5" />}
                  AAA
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "loaders" && (
          <div className="flex flex-col gap-2 pointer-events-auto h-[145px] overflow-y-auto custom-scrollbar">
            {loaderPresets.map((l, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-1.5 rounded bg-jet-black/40 border border-brand-border/10 text-[10px] font-mono"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 flex items-center justify-center">
                    {i === 0 && <div className="w-4 h-4 rounded-full bg-strong-cyan animate-ping"></div>}
                    {i === 1 && (
                      <div className="w-4 h-4 border-2 border-brand-border/30 border-t-grapefruit-pink rounded-full animate-spin"></div>
                    )}
                    {i === 2 && (
                      <div className="w-4 h-4 bg-strong-cyan animate-pulse"></div>
                    )}
                  </div>
                  <span className="text-mint-cream font-bold">{l.name}</span>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => handleCopy(l.css, `${i}-css`)}
                    className="p-1 text-strong-cyan hover:bg-strong-cyan/10 rounded border border-brand-border/10 flex items-center gap-0.5"
                    title="Copiar CSS"
                  >
                    {isCopied === `${i}-css` ? (
                      <Check className="w-2.5 h-2.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-2.5 h-2.5" />
                    )}
                    CSS
                  </button>
                  <button
                    onClick={() => handleCopy(l.html, `${i}-html`)}
                    className="p-1 text-grapefruit-pink hover:bg-grapefruit-pink/10 rounded border border-brand-border/10 flex items-center gap-0.5"
                    title="Copiar HTML"
                  >
                    {isCopied === `${i}-html` ? (
                      <Check className="w-2.5 h-2.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-2.5 h-2.5" />
                    )}
                    DIV
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Info Statement */}
      <div className="text-center font-mono text-[9px] text-brand-gray/80 pb-0.5">
        {activeTab === "animations" && "Ajuste o easing e dispare transições fluidas de render."}
        {activeTab === "contrast" && "Valide a legibilidade WCAG para projetos de ponta de UI."}
        {activeTab === "loaders" && "Animações puros em CSS com apenas uma div limpa."}
      </div>
    </div>
  );
}
