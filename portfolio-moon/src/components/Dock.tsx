import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { Compass } from "lucide-react";
import type { SectionId } from "../types";

interface DockProps {
  activeSection: SectionId | null;
  onOpenSection: (section: SectionId, withSidebar?: boolean) => void;
}

export function Dock({ activeSection, onOpenSection }: DockProps) {
  const now = new Date();
  const monthShort = now
    .toLocaleDateString("pt-BR", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  const dayNumber = now.getDate();

  const dockItems: {
    id: string;
    label: string;
    target: SectionId;
    icon: React.ReactNode;
  }[] = [
    {
      id: "finder",
      label: "Finder",
      target: "inicio",
      icon: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#6ec6ff] to-[#2e8ae6] flex items-center justify-center shadow-md border border-white/40">
          <span className="text-white text-xl font-bold select-none">☺</span>
        </div>
      ),
    },
    {
      id: "launchpad",
      label: "Launchpad",
      target: "projetos",
      icon: (
        <div className="w-11 h-11 rounded-xl bg-white/90 grid grid-cols-3 gap-1 p-2 shadow-md border border-slate-200">
          <span className="rounded-[3px] bg-[#94a6b7]" />
          <span className="rounded-[3px] bg-[#6488ea]" />
          <span className="rounded-[3px] bg-[#8eb8d9]" />
          <span className="rounded-[3px] bg-[#b0c4de]" />
          <span className="rounded-[3px] bg-[#5c7fa3]" />
          <span className="rounded-[3px] bg-[#94a6b7]" />
          <span className="rounded-[3px] bg-[#7ba4c7]" />
          <span className="rounded-[3px] bg-[#a3bbd1]" />
          <span className="rounded-[3px] bg-[#6d8ba8]" />
        </div>
      ),
    },
    {
      id: "safari",
      label: "Safari",
      target: "inicio",
      icon: (
        <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shadow-md border border-slate-200">
          <div className="w-9 h-9 rounded-full bg-gradient-to-b from-[#4bb5ff] to-[#1e6de0] flex items-center justify-center text-white">
            <Compass className="w-6 h-6" />
          </div>
        </div>
      ),
    },
    {
      id: "calendario",
      label: "Calendário",
      target: "comissoes",
      icon: (
        <div className="w-11 h-11 rounded-xl bg-white overflow-hidden flex flex-col shadow-md border border-slate-200">
          <div className="bg-[#e05252] text-white text-[9px] font-bold text-center py-0.5 tracking-wider">
            {monthShort}
          </div>
          <div className="flex-1 flex items-center justify-center text-slate-800 text-lg font-semibold leading-none">
            {dayNumber}
          </div>
        </div>
      ),
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      target: "contato",
      icon: (
        <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#4ce16c] to-[#24b647] flex items-center justify-center shadow-md text-white">
          <FaWhatsapp className="w-7 h-7" />
        </div>
      ),
    },
    {
      id: "notas",
      label: "Notas",
      target: "sobre",
      icon: (
        <div className="w-11 h-11 rounded-xl bg-white overflow-hidden flex flex-col shadow-md border border-slate-200">
          <div className="h-3 bg-gradient-to-r from-[#f7d046] to-[#f2b824]" />
          <div className="flex-1 p-1.5 flex flex-col justify-center gap-1">
            <div className="h-[2px] bg-slate-200 rounded" />
            <div className="h-[2px] bg-slate-200 rounded" />
            <div className="h-[2px] w-2/3 bg-slate-200 rounded" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40">
      <nav
        aria-label="Dock do macOS"
        className="flex items-end gap-2.5 px-3.5 py-2 rounded-2xl bg-white/55 backdrop-blur-xl border border-white/70 shadow-[0_12px_32px_rgba(100,120,140,0.3)]">
        {dockItems.map((item) => {
          const isActive = activeSection === item.target;

          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.22, y: -8 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              onClick={() => onOpenSection(item.target, item.id === "finder")}
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none">
              {/* Tooltip flutuante com o nome do app */}
              <span className="pointer-events-none absolute -top-9 px-2.5 py-0.5 rounded-md bg-slate-800/85 text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                {item.label}
              </span>

              {item.icon}

              {/* Pontinho indicando app ativo */}
              <span
                className={`mt-1 w-1 h-1 rounded-full transition-opacity ${
                  isActive ? "bg-slate-700 opacity-100" : "opacity-0"
                }`}
              />
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}
