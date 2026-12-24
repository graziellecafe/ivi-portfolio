import { motion } from "framer-motion";
import { Compass, AtSign, Mail, Music, Settings } from "lucide-react";
import type { SectionId } from "../types";

interface DockProps {
  activeSection: SectionId | null;
  onOpenSection: (section: SectionId, withSidebar?: boolean) => void;
}

function FinderIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-md select-none"
      fill="none">
      <defs>
        <linearGradient
          id="finderBlue"
          x1="16"
          y1="0"
          x2="16"
          y2="64"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#26c6ff" />
          <stop offset="1" stopColor="#126bff" />
        </linearGradient>
        <linearGradient
          id="finderWhite"
          x1="48"
          y1="0"
          x2="48"
          y2="64"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#dde4ee" />
        </linearGradient>
        <clipPath id="finderClip">
          <rect x="2" y="2" width="60" height="60" rx="14" />
        </clipPath>
      </defs>
      <g clipPath="url(#finderClip)">
        <rect x="2" y="2" width="60" height="60" fill="url(#finderBlue)" />
        <path
          d="M35.5 2 H62 V62 H37 C34.5 52 34 44 34 36.5 H26.5 C26.5 24 30 12 35.5 2 Z"
          fill="url(#finderWhite)"
        />
        <path
          d="M35.5 2 C30 12 26.5 24 26.5 36.5 H34"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="1.2"
          fill="none"
        />
        <rect x="18" y="20" width="3.5" height="9" rx="1.75" fill="#1e242b" />
        <rect x="42.5" y="20" width="3.5" height="9" rx="1.75" fill="#1e242b" />
        <path
          d="M15.5 41.5 C22 49.5 42 49.5 48.5 41.5"
          stroke="#1e242b"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  );
}

function LaunchpadIcon() {
  const tiles = [
    { x: 11, y: 11, from: "#4df052", to: "#1cc42c" },
    { x: 26, y: 11, from: "#ffdf3b", to: "#f2a900" },
    { x: 41, y: 11, from: "#ffa028", to: "#e56500" },
    { x: 11, y: 26, from: "#ff3b30", to: "#c40d0d" },
    { x: 26, y: 26, from: "#e5e9ee", to: "#8b939b" },
    { x: 41, y: 26, from: "#ff4f7d", to: "#e01e52" },
    { x: 11, y: 41, from: "#b65cff", to: "#7828bd" },
    { x: 26, y: 41, from: "#36c4ff", to: "#126eff" },
    { x: 41, y: 41, from: "#4ce8c2", to: "#16b58b" },
  ];

  return (
    <svg
      viewBox="0 0 64 64"
      className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-md select-none"
      fill="none">
      <defs>
        <linearGradient
          id="lpBg"
          x1="32"
          y1="2"
          x2="32"
          y2="62"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#e2e0dd" />
          <stop offset="1" stopColor="#c7c4c0" />
        </linearGradient>
        {tiles.map((t, i) => (
          <linearGradient
            key={i}
            id={`lpTile${i}`}
            x1={t.x}
            y1={t.y}
            x2={t.x}
            y2={t.y + 12}
            gradientUnits="userSpaceOnUse">
            <stop stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
        ))}
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#lpBg)" />
      {tiles.map((t, i) => (
        <rect
          key={i}
          x={t.x}
          y={t.y}
          width="12"
          height="12"
          rx="3"
          fill={`url(#lpTile${i})`}
        />
      ))}
    </svg>
  );
}

function AppStoreIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-md select-none"
      fill="none">
      <defs>
        <linearGradient
          id="appStoreGrad"
          x1="32"
          y1="2"
          x2="32"
          y2="62"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#35c3ff" />
          <stop offset="1" stopColor="#1268eb" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="url(#appStoreGrad)"
      />
      <path
        d="M32 14 L18 46"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M32 14 L46 46"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M16 38 H48"
        stroke="#ffffff"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DockFolderIcon() {
  return (
    <svg
      viewBox="0 0 64 56"
      className="w-9 h-8 sm:w-10 sm:h-9 drop-shadow-md select-none"
      fill="none">
      <defs>
        <linearGradient
          id="dockFolderGrad"
          x1="32"
          y1="14"
          x2="32"
          y2="52"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#8ecdf9" />
          <stop offset="1" stopColor="#489ee8" />
        </linearGradient>
      </defs>
      <path
        d="M4 12 C4 8.7 6.7 6 10 6 H23 C25 6 26.8 7 28 8.6 L31 12 H54 C57.3 12 60 14.7 60 18 V46 C60 49.3 57.3 52 54 52 H10 C6.7 52 4 49.3 4 46 V12 Z"
        fill="#5aa8e8"
      />
      <rect
        x="4"
        y="15"
        width="56"
        height="37"
        rx="7"
        fill="url(#dockFolderGrad)"
      />
      <rect
        x="7"
        y="18"
        width="50"
        height="2"
        rx="1"
        fill="rgba(255,255,255,0.45)"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-9 h-9 sm:w-10 sm:h-10 drop-shadow-md select-none"
      fill="none">
      <defs>
        <linearGradient
          id="trashBody"
          x1="16"
          y1="16"
          x2="48"
          y2="58"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#f3f6fa" />
          <stop offset="0.5" stopColor="#cfd7e2" />
          <stop offset="1" stopColor="#9aa5b5" />
        </linearGradient>
      </defs>
      <ellipse
        cx="32"
        cy="14"
        rx="18"
        ry="4.5"
        fill="#e2e8f0"
        stroke="#94a3b8"
        strokeWidth="1.4"
      />
      <path
        d="M15 15 L19.5 53 C20 56 25 58 32 58 C39 58 44 56 44.5 53 L49 15 Z"
        fill="url(#trashBody)"
        stroke="#94a3b8"
        strokeWidth="1.4"
      />
      <path
        d="M24 22 L25.5 51 M32 22 V52 M40 22 L38.5 51"
        stroke="rgba(100,116,139,0.45)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface DockItemConfig {
  id: string;
  label: string;
  target: SectionId | "close";
  withSidebar?: boolean;
  hideOnMobile?: boolean;
  icon: React.ReactNode;
}

export function Dock({ activeSection, onOpenSection }: DockProps) {
  const now = new Date();
  const monthShort = now
    .toLocaleDateString("pt-BR", { month: "short" })
    .replace(".", "")
    .toUpperCase();
  const dayNumber = now.getDate();

  // No celular aparecem os 5 apps essenciais + Lixeira; no computador aparecem todos
  const mainApps: DockItemConfig[] = [
    {
      id: "finder",
      label: "Início",
      target: "inicio",
      withSidebar: true,
      icon: <FinderIcon />,
    },
    {
      id: "launchpad",
      label: "Serviços Fornecidos",
      target: "projetos",
      icon: <LaunchpadIcon />,
    },
    {
      id: "safari",
      label: "Safari",
      target: "inicio",
      hideOnMobile: true,
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] bg-white flex items-center justify-center shadow-md border border-slate-200">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-b from-[#4bb5ff] to-[#1e6de0] flex items-center justify-center text-white">
            <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
        </div>
      ),
    },
    {
      id: "redes",
      label: "Redes Sociais",
      target: "contato",
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] bg-gradient-to-b from-[#b4c8dc] to-[#7d97b0] flex items-center justify-center shadow-md border border-white/50 text-white">
          <AtSign className="w-5 h-5 stroke-[2.5]" />
        </div>
      ),
    },
    {
      id: "mail",
      label: "Mail",
      target: "contato",
      hideOnMobile: true,
      icon: (
        <div className="w-10 h-10 rounded-[11px] bg-gradient-to-b from-[#46b8ff] to-[#176be0] flex items-center justify-center shadow-md text-white">
          <Mail className="w-5 h-5" />
        </div>
      ),
    },
    {
      id: "calendario",
      label: "Calendário",
      target: "contato",
      hideOnMobile: true,
      icon: (
        <div className="w-10 h-10 rounded-[11px] bg-white overflow-hidden flex flex-col shadow-md border border-slate-200">
          <div className="bg-[#e05252] text-white text-[8px] font-bold text-center py-[1px] tracking-wider">
            {monthShort}
          </div>
          <div className="flex-1 flex items-center justify-center text-slate-800 text-base font-semibold leading-none">
            {dayNumber}
          </div>
        </div>
      ),
    },
    {
      id: "notas",
      label: "Sobre Mim",
      target: "sobre",
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] bg-white overflow-hidden flex flex-col shadow-md border border-slate-200">
          <div className="h-2.5 bg-gradient-to-r from-[#f7d046] to-[#f2b824]" />
          <div className="flex-1 p-1.5 flex flex-col justify-center gap-1">
            <div className="h-[2px] bg-slate-200 rounded" />
            <div className="h-[2px] bg-slate-200 rounded" />
            <div className="h-[2px] w-2/3 bg-slate-200 rounded" />
          </div>
        </div>
      ),
    },
    {
      id: "photoshop",
      label: "Habilidades",
      target: "habilidades",
      icon: (
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[11px] bg-[#001e36] border-2 border-[#31a8ff]/80 flex items-center justify-center shadow-md">
          <span className="text-[#31a8ff] font-bold text-[14px] sm:text-[15px] tracking-tight leading-none select-none">
            Ps
          </span>
        </div>
      ),
    },
    {
      id: "illustrator",
      label: "Illustrator",
      target: "habilidades",
      hideOnMobile: true,
      icon: (
        <div className="w-10 h-10 rounded-[11px] bg-[#330000] border-2 border-[#ff9a00]/85 flex items-center justify-center shadow-md">
          <span className="text-[#ff9a00] font-bold text-[15px] tracking-tight leading-none select-none">
            Ai
          </span>
        </div>
      ),
    },
    {
      id: "tv",
      label: "Apple TV",
      target: "projetos",
      hideOnMobile: true,
      icon: (
        <div className="w-10 h-10 rounded-[11px] bg-gradient-to-b from-[#2f333a] to-[#111317] flex items-center justify-center shadow-md border border-white/15">
          <span className="text-white font-semibold text-[11px] tracking-tight select-none">
            tv
          </span>
        </div>
      ),
    },
    {
      id: "music",
      label: "Apple Music",
      target: "sobre",
      hideOnMobile: true,
      icon: (
        <div className="w-10 h-10 rounded-[11px] bg-gradient-to-b from-[#fa586a] to-[#e62247] flex items-center justify-center shadow-md text-white">
          <Music className="w-5 h-5 stroke-[2.3]" />
        </div>
      ),
    },
    {
      id: "appstore",
      label: "App Store",
      target: "habilidades",
      hideOnMobile: true,
      icon: <AppStoreIcon />,
    },
    {
      id: "ajustes",
      label: "Ajustes",
      target: "habilidades",
      hideOnMobile: true,
      icon: (
        <div className="w-10 h-10 rounded-[11px] bg-gradient-to-b from-[#e4e8ee] to-[#aeb6c2] flex items-center justify-center shadow-md border border-white/60 text-[#475569]">
          <Settings className="w-5 h-5" />
        </div>
      ),
    },
  ];

  const utilityApps: DockItemConfig[] = [
    {
      id: "pasta-projetos",
      label: "Serviços Fornecidos",
      target: "projetos",
      hideOnMobile: true,
      icon: <DockFolderIcon />,
    },
    {
      id: "lixeira",
      label: "Fechar",
      target: "close",
      icon: <TrashIcon />,
    },
  ];

  const handleClick = (item: DockItemConfig) => {
    if (item.target === "close") {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      return;
    }
    onOpenSection(item.target, item.withSidebar ?? false);
  };

  const renderDockButton = (item: DockItemConfig) => {
    const isActive =
      item.target !== "close" &&
      activeSection === item.target &&
      (item.id === "finder" ||
        item.id === "launchpad" ||
        item.id === "redes" ||
        item.id === "notas" ||
        item.id === "photoshop");

    return (
      <motion.button
        key={item.id}
        whileHover={{ scale: 1.2, y: -6 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
        onClick={() => handleClick(item)}
        aria-label={item.label}
        className={`group relative flex-col items-center cursor-pointer focus:outline-none ${
          item.hideOnMobile ? "hidden md:flex" : "flex"
        }`}>
        {/* Tooltip apenas em telas com mouse */}
        <span className="hidden md:block pointer-events-none absolute -top-9 px-2.5 py-0.5 rounded-md bg-slate-800/85 text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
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
  };

  return (
    <div
      className="fixed left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
      style={{ bottom: "max(0.65rem, env(safe-area-inset-bottom))" }}>
      <nav
        aria-label="Dock do macOS"
        className="flex items-end gap-2 sm:gap-2 px-3 py-1.5 sm:py-2 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/75 shadow-[0_12px_32px_rgba(100,120,140,0.3)]">
        {mainApps.map(renderDockButton)}

        {/* Divisória vertical clássica do Dock do macOS */}
        <div className="w-[1px] h-8 sm:h-9 bg-slate-400/45 mx-0.5 sm:mx-1 mb-1.5 shrink-0" />

        {utilityApps.map(renderDockButton)}
      </nav>
    </div>
  );
}
