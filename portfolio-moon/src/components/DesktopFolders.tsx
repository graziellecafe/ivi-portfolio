import { motion } from "framer-motion";
import type { SectionId } from "../types";

interface DesktopFoldersProps {
  activeSection: SectionId | null;
  onOpenSection: (section: SectionId) => void;
}

const FOLDERS: { id: SectionId; label: string }[] = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre Mim" },
  { id: "projetos", label: "Projetos" },
  { id: "habilidades", label: "Habilidades" },
  { id: "contato", label: "Contato" },
];

function MacFolderIcon({ uid }: { uid: string }) {
  const gradId = `moonFolderGrad-${uid}`;

  return (
    <svg
      viewBox="0 0 64 52"
      className="w-11 h-9 md:w-12 md:h-10 drop-shadow-[0_4px_6px_rgba(100,120,140,0.35)]"
      fill="none">
      {/* Aba de trás da pasta */}
      <path
        d="M4 10C4 6.686 6.686 4 10 4H23.5C25.3 4 27 4.8 28.1 6.2L31 10H54C57.314 10 60 12.686 60 16V42C60 45.314 57.314 48 54 48H10C6.686 48 4 45.314 4 42V10Z"
        fill="#7f97ad"
      />
      {/* Frente da pasta */}
      <rect
        x="4"
        y="13"
        width="56"
        height="35"
        rx="6"
        fill={`url(#${gradId})`}
      />
      {/* Brilho superior */}
      <rect
        x="6"
        y="15"
        width="52"
        height="2"
        rx="1"
        fill="rgba(255,255,255,0.45)"
      />
      <defs>
        <linearGradient
          id={gradId}
          x1="32"
          y1="13"
          x2="32"
          y2="48"
          gradientUnits="userSpaceOnUse">
          <stop stopColor="#b8cde0" />
          <stop offset="1" stopColor="#89a1b8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function DesktopFolders({
  activeSection,
  onOpenSection,
}: DesktopFoldersProps) {
  return (
    <aside
      aria-label="Pastas da área de trabalho"
      className="fixed inset-x-3 bottom-[calc(5.2rem+env(safe-area-inset-bottom))] z-20 mx-auto max-w-[310px] flex flex-wrap justify-center gap-x-2 gap-y-2 md:inset-x-auto md:bottom-auto md:left-4 md:top-12 md:mx-0 md:max-w-none md:flex-col md:flex-nowrap md:justify-start md:gap-3">
      {FOLDERS.map((folder) => {
        const isActive = activeSection === folder.id;

        return (
          <motion.button
            key={folder.id}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => onOpenSection(folder.id)}
            className="group flex flex-col items-center w-[88px] sm:w-24 md:w-20 p-1.5 rounded-xl cursor-pointer transition-colors hover:bg-white/40 active:bg-white/55 focus:outline-none">
            <MacFolderIcon uid={folder.id} />
            <span
              className={`mt-1 px-2 py-0.5 rounded-md text-[11px] md:text-[11.5px] font-medium leading-tight text-center whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-[#94a6b7] text-white shadow-xs"
                  : "text-slate-700 bg-white/60 backdrop-blur-xs group-hover:bg-white/85"
              }`}>
              {folder.label}
            </span>
          </motion.button>
        );
      })}
    </aside>
  );
}
