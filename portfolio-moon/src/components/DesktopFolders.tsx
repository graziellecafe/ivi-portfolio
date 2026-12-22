import { motion } from "framer-motion";
import type { SectionId } from "../types";

interface DesktopFoldersProps {
  activeSection: SectionId | null;
  onOpenSection: (section: SectionId) => void;
}

const FOLDERS: { id: SectionId; label: string }[] = [
  { id: "inicio", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre Mim" },
  { id: "habilidades", label: "Habilidades" },
  { id: "contato", label: "Contato" },
  { id: "comissoes", label: "Comissões" },
];

function MacFolderIcon() {
  return (
    <svg
      viewBox="0 0 64 52"
      className="w-12 h-10 drop-shadow-[0_4px_6px_rgba(100,120,140,0.35)]"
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
        fill="url(#moonFolderGrad)"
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
          id="moonFolderGrad"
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
      className="fixed left-4 top-12 z-20 flex flex-col gap-3">
      {FOLDERS.map((folder) => {
        const isActive = activeSection === folder.id;

        return (
          <motion.button
            key={folder.id}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onOpenSection(folder.id)}
            className="group flex flex-col items-center w-20 p-1.5 rounded-xl cursor-pointer transition-colors hover:bg-white/40 focus:outline-none">
            <MacFolderIcon />
            <span
              className={`mt-1 px-2 py-0.5 rounded-md text-[11.5px] font-medium leading-tight text-center transition-colors ${
                isActive
                  ? "bg-moon-blue text-white shadow-xs"
                  : "text-slate-700 bg-white/55 backdrop-blur-xs group-hover:bg-white/85"
              }`}>
              {folder.label}
            </span>
          </motion.button>
        );
      })}
    </aside>
  );
}
