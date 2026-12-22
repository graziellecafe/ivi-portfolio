import { useState } from "react";
import { motion } from "framer-motion";

export function DesktopBackground() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="fixed inset-0 -z-10 flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundColor: "#dae3ea",
        backgroundImage: `
          repeating-linear-gradient(
            45deg,
            rgba(148, 166, 183, 0.14) 0px,
            rgba(148, 166, 183, 0.14) 1px,
            transparent 1px,
            transparent 48px
          ),
          repeating-linear-gradient(
            -45deg,
            rgba(148, 166, 183, 0.14) 0px,
            rgba(148, 166, 183, 0.14) 1px,
            transparent 1px,
            transparent 48px
          ),
          radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.75) 0%, rgba(218, 227, 234, 0.9) 65%, rgba(148, 166, 183, 0.35) 100%)
        `,
      }}>
      {/* Brilho suave atrás do cisne */}
      <div className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-white/50 blur-3xl" />

      {/* Bloco Central: Cisne Animado + MOON */}
      <div className="relative flex flex-col items-center text-center px-4 -mt-8">
        <span className="text-[11px] sm:text-xs tracking-[0.45em] text-slate-600/80 uppercase mb-3">
          X P J M D I O R X Z
        </span>

        {/* Cisne com movimento suave de flutuar + leve balanço */}
        <motion.div
          animate={{
            y: [0, -8, 0],
            rotate: [-1.2, 1.2, -1.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative flex items-center justify-center mb-1">
          {!imgError ? (
            <img
              src="/assets/cisne.png"
              alt="Cisne MOON Design"
              onError={() => setImgError(true)}
              className="w-52 sm:w-64 md:w-72 drop-shadow-[0_12px_20px_rgba(148,166,183,0.45)] select-none pointer-events-none"
            />
          ) : (
            <div className="w-44 h-44 rounded-full bg-white/60 border border-moon-blue/40 backdrop-blur-sm flex flex-col items-center justify-center shadow-inner text-slate-500">
              <span className="text-6xl">🦢</span>
              <span className="text-[11px] mt-2 px-3 text-slate-500">
                Coloque <b>cisne.png</b> em <code>public/assets/</code>
              </span>
            </div>
          )}
        </motion.div>

        {/* Título MOON */}
        <h1
          className="text-6xl sm:text-7xl md:text-8xl font-serif font-bold tracking-wide text-white select-none"
          style={{
            textShadow:
              "0 4px 12px rgba(148, 166, 183, 0.75), 0 1px 0 rgba(148, 166, 183, 0.9)",
          }}>
          MOON
        </h1>

        {/* Subtítulo */}
        <p className="mt-2 text-xs sm:text-sm tracking-[0.35em] text-slate-700 font-medium uppercase">
          Designer <span className="text-moon-blue mx-1">★</span> Comissões
          Abertas
        </p>
      </div>
    </div>
  );
}
