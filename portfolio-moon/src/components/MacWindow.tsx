import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, Folder, User, Zap, Mail, Lock, PanelLeft } from "lucide-react";
import type { SectionId } from "../types";
import { InicioSection } from "./sections/InicioSection";
import { ProjetosSection } from "./sections/ProjetosSection";
import { SobreMimSection } from "./sections/SobreMimSection";
import { HabilidadesSection } from "./sections/HabilidadesSection";
import { ContatoSection } from "./sections/ContatoSection";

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
  { id: "sobre", label: "Sobre Mim", icon: User },
  { id: "projetos", label: "Projetos", icon: Folder },
  { id: "habilidades", label: "Habilidades", icon: Zap },
  { id: "contato", label: "Contato", icon: Mail },
];

const SECTION_TITLES: Record<SectionId, string> = {
  inicio: "Início",
  projetos: "Projetos",
  sobre: "Sobre Mim",
  habilidades: "Habilidades",
  contato: "Contato",
};

export function MacWindow({
  activeSection,
  showSidebar,
  onSelectSection,
  onToggleSidebar,
  onClose,
}: MacWindowProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  // Fecha ao apertar ESC (se o zoom interno de alguma foto não tiver consumido o ESC antes)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Apenas Projetos abre sem modal, com fundo transparente mostrando o Mac atrás
  if (activeSection === "projetos") {
    return <ProjetosSection onNavigate={onSelectSection} onClose={onClose} />;
  }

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

    return <ContatoSection />;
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
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              title="Fechar (Esc)"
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

        <div className="flex items-center gap-1.5 px-4 py-1 rounded-lg bg-[#e9eff4] text-xs text-slate-600 font-medium truncate max-w-[60%]">
          <Lock className="w-3 h-3 text-[#94a6b7] shrink-0" />
          <span className="truncate">{windowTitle}</span>
        </div>

        <div className="w-14" />
      </div>

      {/* Corpo da janela */}
      <div className="flex-1 flex overflow-hidden">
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

        {/* Área de conteúdo principal branca + rodapé de crédito */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-white flex flex-col">
          <div className="flex-1">{renderContent()}</div>

          <footer className="mt-8 pt-4 border-t border-[#eef3f7] text-center">
            <p className="text-[11.5px] text-slate-400">
              desenvolvido por{" "}
              <a
                href="https://oi-eu-sou-a-cafe.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#94a6b7] hover:text-slate-700 underline underline-offset-2 transition-colors">
                @graziellecafe
              </a>{" "}
              ☕
            </p>
          </footer>
        </div>
      </div>
    </motion.section>
  );
}
