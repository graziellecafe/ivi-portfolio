import { useState } from "react";
import { motion } from "framer-motion";
import type { SectionId } from "../../types";

interface InicioSectionProps {
  onNavigate: (section: SectionId) => void;
}

const FEATURED_PROJECTS = [
  {
    id: "01",
    title: "01. Identidade Moon",
    tags: "Branding • Identidade Visual",
    image: "/assets/projeto-01.jpg",
    fallbackEmoji: "🦢",
  },
  {
    id: "02",
    title: "02. Banners & Headers",
    tags: "Web Design • Banners",
    image: "/assets/projeto-02.jpg",
    fallbackEmoji: "🎀",
  },
  {
    id: "03",
    title: "03. Comissões Digitais",
    tags: "Ilustração • Design Criativo",
    image: "/assets/projeto-03.jpg",
    fallbackEmoji: "✨",
  },
];

export function InicioSection({ onNavigate }: InicioSectionProps) {
  const [logoError, setLogoError] = useState(false);
  const [photoError, setPhotoError] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-5">
      {/* Banner Principal — fundo azul claro com conchinhas, MOON com lacinho, Olá! Sou a Ivi e foto */}
      <div
        className="relative overflow-hidden rounded-2xl bg-[#dce5ee] bg-cover bg-center border border-[#d0dce7] px-5 sm:px-7 py-4 shadow-xs"
        style={{
          backgroundImage: `url('/assets/banner-conchas.jpg')`,
        }}>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Esquerda: MOON grande com lacinho azul e conchas */}
          <div className="shrink-0 flex items-center justify-center">
            {!logoError ? (
              <img
                src="/assets/moon-logo.png"
                alt="Logo MOON"
                onError={() => setLogoError(true)}
                className="h-24 sm:h-28 w-auto object-contain drop-shadow-[0_6px_14px_rgba(148,166,183,0.55)] select-none"
              />
            ) : (
              <span
                className="text-6xl font-serif font-bold tracking-wide text-white select-none"
                style={{
                  textShadow:
                    "0 4px 12px rgba(148, 166, 183, 0.85), 0 1px 0 rgba(148, 166, 183, 0.95)",
                }}>
                MOON
              </span>
            )}
          </div>

          {/* Centro: Olá! Sou a Ivi + Designer ★ Comissões Abertas na mesma linha */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#141c2b] tracking-tight whitespace-nowrap">
              Olá! Sou a Ivi <span className="inline-block">👋</span>
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] font-medium text-[#2c384a] whitespace-nowrap">
              Designer <span className="text-[#1f2d52] mx-1">★</span> Comissões
              Abertas
            </p>
          </div>

          {/* Direita: Foto redonda da Ivi */}
          <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-md bg-[#eef3f7] overflow-hidden flex items-center justify-center">
            {!photoError ? (
              <img
                src="/assets/ivi.jpg"
                alt="Foto da Ivi"
                onError={() => setPhotoError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl">🦢</span>
            )}
          </div>
        </div>
      </div>

      {/* Frase abaixo do banner */}
      <p className="text-[14.5px] text-[#1f2937]">
        Transformando ideias em experiências digitais interativas, elegantes e
        acessíveis.
      </p>

      {/* Projetos em Destaque em negrito com as 3 miniaturas prontas */}
      <div>
        <h3 className="text-lg font-bold text-[#111827] mb-3.5">
          Projetos em Destaque
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FEATURED_PROJECTS.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative overflow-hidden rounded-xl bg-white border border-[#e2e8f0] hover:border-[#94a6b7] p-3 shadow-xs hover:shadow-[0_10px_24px_rgba(148,166,183,0.28)] transition-all duration-300 flex flex-col">
              {/* Brilho sutil passando no hover */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12 z-20" />

              {/* Miniatura do projeto */}
              <div className="h-32 rounded-lg bg-[#dce5ee] overflow-hidden mb-3 flex items-center justify-center">
                {!imgErrors[project.id] ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <span className="text-3xl">{project.fallbackEmoji}</span>
                )}
              </div>

              {/* Nome do tópico em negrito */}
              <h4 className="text-[15px] font-bold text-[#111827]">
                {project.title}
              </h4>

              <span className="mt-1.5 inline-block w-fit text-[11.5px] font-medium px-2.5 py-0.5 rounded-md bg-[#eef2f6] text-[#4b5563]">
                {project.tags}
              </span>

              <button
                onClick={() => onNavigate("projetos")}
                className="mt-3.5 w-full py-2 rounded-lg bg-white border border-[#d8e1ea] text-[#111827] text-xs font-semibold hover:bg-[#eef3f7] hover:border-[#94a6b7] transition-colors cursor-pointer">
                Ver Projeto
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
