import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Folder,
  User,
  Zap,
  Mail,
  Lock,
  PanelLeft,
  X,
} from "lucide-react";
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
  { id: "projetos", label: "Serviços Fornecidos", icon: Folder },
  { id: "habilidades", label: "Habilidades", icon: Zap },
  { id: "contato", label: "Contato", icon: Mail },
];

const SECTION_TITLES: Record<SectionId, string> = {
  inicio: "Início",
  sobre: "Sobre Mim",
  projetos: "Serviços Fornecidos",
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

  // Apenas Serviços Fornecidos abre sem modal, com fundo transparente mostrando o Mac atrás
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
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 20 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={`fixed z-30 flex flex-col overflow-hidden bg-white border border-[#94a6b7]/35 shadow-[0_24px_60px_rgba(100,118,135,0.22)] transition-all duration-300 ${
        isMaximized
          ? "inset-x-2 sm:inset-x-4 top-9 sm:top-10 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] sm:bottom-20 rounded-2xl"
          : "inset-x-2 top-10 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] rounded-2xl md:inset-x-auto md:bottom-auto md:top-14 md:left-1/2 md:-translate-x-1/2 md:w-[92vw] md:max-w-4xl md:h-[72vh] md:max-h-[600px]"
      }`}>
      {/* Barra superior clarinha */}
      <div className="h-11 shrink-0 px-3 sm:px-4 flex items-center justify-between gap-2 bg-[#f4f7f9] border-b border-[#dae3ea]">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onClose}
              title="Fechar (Esc)"
              aria-label="Fechar janela"
              className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 border border-[#e0443e] cursor-pointer"
            />
            <button
              onClick={onClose}
              title="Minimizar"
              aria-label="Minimizar janela"
              className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 border border-[#d89e24] cursor-pointer"
            />
            <button
              onClick={() => setIsMaximized((prev) => !prev)}
              title={isMaximized ? "Restaurar tamanho" : "Expandir"}
              aria-label={isMaximized ? "Restaurar tamanho" : "Expandir janela"}
              className="hidden md:block w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 border border-[#1aab29] cursor-pointer"
            />
          </div>

          <button
            onClick={onToggleSidebar}
            title={
              showSidebar ? "Ocultar barra lateral" : "Mostrar barra lateral"
            }
            className={`hidden md:inline-flex p-1 rounded-md transition-colors cursor-pointer ${
              showSidebar
                ? "bg-[#dae3ea]/70 text-slate-800"
                : "text-slate-500 hover:bg-[#dae3ea]/50"
            }`}>
            <PanelLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 px-3 sm:px-4 py-1 rounded-lg bg-[#e9eff4] text-[11.5px] sm:text-xs text-slate-600 font-medium truncate max-w-[62%]">
          <Lock className="w-3 h-3 text-[#94a6b7] shrink-0" />
          <span className="truncate">{windowTitle}</span>
        </div>

        {/* Botão X acessível ao toque no mobile; espaçador no desktop */}
        <div className="flex items-center justify-end md:w-14">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="md:hidden w-8 h-8 rounded-lg bg-[#e9eff4] active:bg-[#dae3ea] text-slate-600 flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Navegação horizontal por abas exclusiva para Mobile */}
      <nav
        aria-label="Seções do portfólio"
        className="md:hidden shrink-0 flex items-center gap-1.5 px-3 py-2 bg-[#f4f7f9]/85 border-b border-[#dae3ea] overflow-x-auto no-scrollbar">
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isSelected = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isSelected
                  ? "bg-[#94a6b7] text-white shadow-2xs"
                  : "bg-white text-slate-600 border border-[#dae3ea]"
              }`}>
              <Icon
                className={`w-3.5 h-3.5 shrink-0 ${
                  isSelected ? "text-white" : "text-[#94a6b7]"
                }`}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Corpo da janela */}
      <div className="flex-1 flex overflow-hidden">
        {/* Barra lateral clássica do Finder no Desktop */}
        {showSidebar && (
          <aside className="hidden md:flex w-52 shrink-0 bg-[#eef3f7] border-r border-[#dae3ea] p-3 flex-col gap-1 overflow-y-auto">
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
        <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6 md:p-7 bg-white flex flex-col">
          <div className="flex-1">{renderContent()}</div>

          <footer className="mt-6 sm:mt-8 pt-4 border-t border-[#eef3f7] text-center">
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
