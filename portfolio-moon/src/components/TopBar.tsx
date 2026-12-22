import { useEffect, useState } from "react";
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
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);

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

      setDateTime(
        `${capitalize(weekday)}, ${day} de ${capitalize(month)}  ${time}`
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-7 px-3 flex items-center justify-between bg-white/65 backdrop-blur-md border-b border-moon-blue/25 text-[13px] text-slate-800 shadow-xs">
      {/* Lado Esquerdo: Maçã + Menus */}
      <div className="flex items-center gap-1">
        <div className="relative">
          <button
            onClick={() => setAppleMenuOpen((prev) => !prev)}
            className="px-2 py-0.5 rounded hover:bg-moon-blue/20 transition-colors cursor-pointer flex items-center"
            aria-label="Menu Apple">
            <FaApple className="text-[15px]" />
          </button>

          {appleMenuOpen && (
            <div
              onMouseLeave={() => setAppleMenuOpen(false)}
              className="absolute left-0 top-7 w-52 rounded-lg bg-white/90 backdrop-blur-xl shadow-lg border border-moon-blue/30 py-1.5 text-[13px] text-slate-700">
              <div className="px-3 py-1 hover:bg-moon-blue/20 cursor-pointer">
                Sobre este Portfólio
              </div>
              <div className="my-1 border-t border-moon-blue/20" />
              <div className="px-3 py-1 hover:bg-moon-blue/20 cursor-pointer">
                Ajustes do Sistema...
              </div>
              <div className="px-3 py-1 hover:bg-moon-blue/20 cursor-pointer">
                MOON Design — Ivi
              </div>
            </div>
          )}
        </div>

        <span className="font-semibold px-2 py-0.5 rounded hover:bg-moon-blue/20 cursor-default">
          Chrome
        </span>

        <nav className="hidden md:flex items-center">
          {MENU_ITEMS.map((item) => (
            <button
              key={item}
              className="px-2 py-0.5 rounded hover:bg-moon-blue/20 transition-colors cursor-default">
              {item}
            </button>
          ))}
        </nav>
      </div>

      {/* Lado Direito: Status + Relógio */}
      <div className="flex items-center gap-3 text-slate-700">
        <Wifi className="w-3.5 h-3.5" />

        {/* Ícone de Bateria estilo macOS */}
        <div className="hidden sm:flex items-center gap-1 text-[12px]">
          <span>88%</span>
          <div className="w-5 h-2.5 border border-slate-700 rounded-[3px] p-[1px] flex items-center">
            <div className="w-[82%] h-full bg-slate-700 rounded-[1px]" />
          </div>
        </div>

        <SlidersHorizontal className="w-3.5 h-3.5 hidden sm:block" />
        <Search className="w-3.5 h-3.5" />

        <span className="text-[12.5px] font-medium tracking-tight">
          {dateTime}
        </span>
      </div>
    </header>
  );
}
