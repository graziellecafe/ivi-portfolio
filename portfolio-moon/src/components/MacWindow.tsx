import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Folder,
  User,
  Zap,
  Mail,
  FileText,
  Lock,
  PanelLeft,
} from "lucide-react";
import type { SectionId } from "../types";
import { InicioSection } from "./sections/InicioSection";
import { SobreMimSection } from "./sections/SobreMimSection";
import { HabilidadesSection } from "./sections/HabilidadesSection";
import { ContatoSection } from "./sections/ContatoSection";
import { ComissoesSection } from "./sections/ComissoesSection";

interface MacWindowProps {
  activeSection: SectionId;
  showSidebar: boolean;
  onSelectSection: (section: SectionId) => void;
  onToggleSidebar: () => void;
  onClose: () => void;
}

const SIDEBAR_ITEMS: {
  id: SectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "projetos", label: "Projetos", icon: Folder },
  { id: "sobre", label: "Sobre Mim", icon: User },
  { id: "habilidades", label: "Habilidades", icon: Zap },
  { id: "contato", label: "Contato", icon: Mail },
  { id: "comissoes", label: "Comissões", icon: FileText },
];

const SECTION_TITLES: Record<SectionId, string> = {
  inicio: "Início",
  projetos: "Projetos",
  sobre: "Sobre Mim",
  habilidades: "Habilidades",
  contato: "Contato",
  comissoes: "Comissões",
};

export function MacWindow({
  activeSection,
  showSidebar,
  onSelectSection,
  onToggleSidebar,
  onClose,
}: MacWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  const windowTitle = showSidebar
    ? `Portfólio • Ivi — MOON Design`
    : `${SECTION_TITLES[activeSection]} • MOON Design`;

  const renderContent = () => {
    if (activeSection === "inicio") {
      return <InicioSection onNavigate={onSelectSection} />;
    }

    if (activeSection === "sobre") {
      return <SobreMimSection />;
    }

    if (activeSection === "habilidades") {
      return <HabilidadesSection />;
    }

    if (activeSection === "contato") {
      return <ContatoSection />;
    }

    if (activeSection === "comissoes") {
      return <ComissoesSection onNavigate={onSelectSection} />;
    }

    return (
      <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-[#dae3ea]/35 border border-dashed border-[#94a6b7]">
        <span className="text-3xl mb-2">✨</span>
        <h3 className="text-lg font-semibold text-slate-800">
          Seção: {SECTION_TITLES[activeSection]}
        </h3>
        <p className="text-sm text-slate-600 mt-1 max-w-sm">
          Vamos montar o conteúdo completo dessa tela na próxima etapa!
        </p>
      </div>
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 24 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={`fixed z-30 flex flex-col overflow-hidden bg-white border border-[#94a6b7]/35 shadow-[0_24px_60px_rgba(100,118,135,0.22)] transition-all duration-300 ${
        isMaximized
          ? "inset-x-4 top-10 bottom-20 rounded-2xl"
          : "top-14 left-1/2 -translate-x-1/2 w-[92vw] max-w-4xl h-[72vh] max-h-[600px] rounded-2xl"
      }`}>
      {/* Barra superior clarinha */}
      <div className="h-11 shrink-0 px-4 flex items-center justify-between bg-[#f4f7f9] border-b border-[#dae3ea]">
        {/* Botões semáforo + alternar barra lateral */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              title="Fechar"
              className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 border border-[#e0443e] cursor-pointer"
            />
            <button
              onClick={onClose}
              title="Minimizar"
              className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 border border-[#d89e24] cursor-pointer"
            />
            <button
              onClick={() => setIsMaximized((prev) => !prev)}
              title={isMaximized ? "Restaurar tamanho" : "Expandir"}
              className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 border border-[#1aab29] cursor-pointer"
            />
          </div>

          <button
            onClick={onToggleSidebar}
            title={
              showSidebar ? "Ocultar barra lateral" : "Mostrar barra lateral"
            }
            className={`p-1 rounded-md transition-colors cursor-pointer ${
              showSidebar
                ? "bg-[#dae3ea]/70 text-slate-800"
                : "text-slate-500 hover:bg-[#dae3ea]/50"
            }`}>
            <PanelLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Barra de endereço central */}
        <div className="flex items-center gap-1.5 px-4 py-1 rounded-lg bg-[#e9eff4] text-xs text-slate-600 font-medium truncate max-w-[60%]">
          <Lock className="w-3 h-3 text-[#94a6b7] shrink-0" />
          <span className="truncate">{windowTitle}</span>
        </div>

        <div className="w-14" />
      </div>

      {/* Corpo da janela */}
      <div className="flex-1 flex overflow-hidden">
        {/* Barra lateral (só aparece quando showSidebar = true) */}
        {showSidebar && (
          <aside className="w-44 sm:w-52 shrink-0 bg-[#eef3f7] border-r border-[#dae3ea] p-3 flex flex-col gap-1 overflow-y-auto">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isSelected = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectSection(item.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer text-left ${
                    isSelected
                      ? "bg-[#dae3ea] text-slate-900"
                      : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                  }`}>
                  <Icon className="w-4 h-4 text-[#94a6b7] shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </aside>
        )}

        {/* Área de conteúdo principal branca */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-white">
          {renderContent()}
        </div>
      </div>
    </motion.section>
  );
}
