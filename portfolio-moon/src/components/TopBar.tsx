import { useEffect, useRef, useState } from "react";
import { FaApple } from "react-icons/fa";
import { Wifi, Search, SlidersHorizontal } from "lucide-react";

const MENU_ITEMS = [
  "Arquivo",
  "Editar",
  "Visualizar",
  "Histórico",
  "Favoritos",
  "Guia",
  "Janelas",
  "Ajuda",
];

export function TopBar() {
  const [dateTime, setDateTime] = useState("");
  const [shortTime, setShortTime] = useState("");
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const weekday = now
        .toLocaleDateString("pt-BR", { weekday: "short" })
        .replace(".", "");
      const day = now.getDate();
      const month = now
        .toLocaleDateString("pt-BR", { month: "short" })
        .replace(".", "");
      const time = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const capitalize = (str: string) =>
        str.charAt(0).toUpperCase() + str.slice(1);

      setShortTime(time);
      setDateTime(
        `${capitalize(weekday)}, ${day} de ${capitalize(month)}  ${time}`
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  // Fecha o menu da Maçã ao tocar ou clicar fora (essencial no celular)
  useEffect(() => {
    if (!appleMenuOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setAppleMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [appleMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-8 sm:h-7 px-2.5 sm:px-3 flex items-center justify-between bg-white/70 backdrop-blur-md border-b border-[#94a6b7]/25 text-[12.5px] sm:text-[13px] text-slate-800 shadow-xs">
      {/* Lado Esquerdo: Maçã + Menus */}
      <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setAppleMenuOpen((prev) => !prev)}
            className="px-2 py-1 sm:py-0.5 rounded hover:bg-[#94a6b7]/20 active:bg-[#94a6b7]/25 transition-colors cursor-pointer flex items-center"
            aria-label="Menu Apple"
            aria-expanded={appleMenuOpen}>
            <FaApple className="text-[15px]" />
          </button>

          {appleMenuOpen && (
            <div
              onMouseLeave={() => setAppleMenuOpen(false)}
              className="absolute left-0 top-8 sm:top-7 w-52 rounded-xl sm:rounded-lg bg-white/95 backdrop-blur-xl shadow-lg border border-[#94a6b7]/30 py-1.5 text-[13px] text-slate-700">
              <button
                type="button"
                onClick={() => setAppleMenuOpen(false)}
                className="w-full text-left px-3 py-1.5 sm:py-1 hover:bg-[#94a6b7]/20 active:bg-[#94a6b7]/25 cursor-pointer">
                Sobre este Portfólio
              </button>
              <div className="my-1 border-t border-[#94a6b7]/20" />
              <button
                type="button"
                onClick={() => setAppleMenuOpen(false)}
                className="w-full text-left px-3 py-1.5 sm:py-1 hover:bg-[#94a6b7]/20 active:bg-[#94a6b7]/25 cursor-pointer">
                Ajustes do Sistema...
              </button>
              <button
                type="button"
                onClick={() => setAppleMenuOpen(false)}
                className="w-full text-left px-3 py-1.5 sm:py-1 hover:bg-[#94a6b7]/20 active:bg-[#94a6b7]/25 cursor-pointer">
                MOON Design — Ivi
              </button>
            </div>
          )}
        </div>

        <span className="font-semibold px-1.5 sm:px-2 py-0.5 rounded hover:bg-[#94a6b7]/20 cursor-default truncate">
          Chrome
        </span>

        <nav className="hidden lg:flex items-center">
          {MENU_ITEMS.map((item) => (
            <button
              key={item}
              type="button"
              className="px-2 py-0.5 rounded hover:bg-[#94a6b7]/20 transition-colors cursor-default">
              {item}
            </button>
          ))}
        </nav>
      </div>

      {/* Lado Direito: Status + Relógio */}
      <div className="flex items-center gap-2 sm:gap-3 text-slate-700 shrink-0">
        <Wifi className="w-3.5 h-3.5" />

        {/* Ícone de Bateria estilo macOS (no celular oculta a porcentagem para sobrar espaço) */}
        <div className="flex items-center gap-1 text-[12px]">
          <span className="hidden sm:inline">88%</span>
          <div className="w-5 h-2.5 border border-slate-700 rounded-[3px] p-[1px] flex items-center">
            <div className="w-[82%] h-full bg-slate-700 rounded-[1px]" />
          </div>
        </div>

        <SlidersHorizontal className="w-3.5 h-3.5 hidden sm:block" />
        <Search className="w-3.5 h-3.5 hidden sm:block" />

        {/* Horário compacto no celular; data + horário completos no tablet/desktop */}
        <span className="sm:hidden text-[12px] font-semibold tracking-tight whitespace-nowrap">
          {shortTime}
        </span>
        <span className="hidden sm:inline text-[12.5px] font-medium tracking-tight whitespace-nowrap">
          {dateTime}
        </span>
      </div>
    </header>
  );
}
