import { useState } from "react";
import { motion } from "framer-motion";

const TAGS = [
  "Identidade Visual",
  "Banners",
  "Direção Criativa",
  "Design Digital",
  "Branding",
];

const HIGHLIGHTS = [
  {
    icon: "✨",
    title: "Filosofia",
    description:
      "Design com alma, sensibilidade e atenção a cada detalhe visual.",
  },
  {
    icon: "🎨",
    title: "Especialidade",
    description:
      "Identidades visuais completas, banners e design digital para marcas e criadoras.",
  },
  {
    icon: "🦢",
    title: "Inspiração",
    description:
      "Estética delicada, laços de cetim, pérolas, conchas e o encanto do cisne.",
  },
];

const MOODBOARD = [
  {
    id: "m1",
    label: "Cisne & Pérolas",
    image: "/assets/mood-01.jpg",
    bg: "bg-[#eef3f7]",
    fallback: "🦢",
  },
  {
    id: "m2",
    label: "Conchas & Laços",
    image: "/assets/mood-02.jpg",
    bg: "bg-[#dce5ee]",
    fallback: "🐚",
  },
  {
    id: "m3",
    label: "Universo MOON",
    image: "/assets/mood-03.jpg",
    bg: "bg-[#dce5ee]",
    fallback: "🌙",
  },
  {
    id: "m4",
    label: "Papelaria & Detalhes",
    image: "/assets/mood-04.jpg",
    bg: "bg-[#eef3f7]",
    fallback: "💌",
  },
];

export function SobreMimSection() {
  const [photoError, setPhotoError] = useState(false);
  const [moodErrors, setMoodErrors] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Card Principal Sobre Mim */}
      <div className="rounded-2xl bg-[#eef3f7] border border-[#d0dce7] p-4 sm:p-6">
        <div className="flex flex-col-reverse sm:flex-row items-center sm:items-start justify-between gap-4 sm:gap-5">
          {/* Textos e Tags */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-xl sm:text-[26px] font-bold text-[#141c2b] tracking-tight">
              Olá, eu sou a Ivi <span className="inline-block">✨</span>
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#4b5563]">
              Designer Gráfica &amp; Fundadora da MOON
            </p>

            <p className="mt-3 text-[13px] sm:text-[13.5px] leading-relaxed text-[#374151]">
              Olá, sou a <strong>Moon</strong>! Designer autodidata e sempre
              busco aprimorar técnicas com estudos, e colocar em prática. Minha{" "}
              <strong>especialidade</strong> é designs de catálogos de
              cartomantes, mas faço trabalhos para empresas e sites, basta me
              passar sua ideia que fazemos um orçamento e coloco o que você
              deseja em prática!
            </p>

            {/* Tags */}
            <div className="mt-3.5 sm:mt-4 flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 sm:px-3 py-1 rounded-full bg-white/85 border border-[#d0dce7] text-[11px] sm:text-[11.5px] font-medium text-[#374151]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Foto Redonda da Ivi */}
          <div className="shrink-0 w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-md bg-[#dae3ea] overflow-hidden flex items-center justify-center">
            {!photoError ? (
              <img
                src="/assets/ivi.jpg"
                alt="Foto da Ivi"
                onError={() => setPhotoError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl sm:text-4xl">🦢</span>
            )}
          </div>
        </div>
      </div>

      {/* 3 Cards de Destaque: Filosofia, Especialidade e Inspiração */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
        {HIGHLIGHTS.map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#94a6b7] p-3.5 sm:p-4 transition-colors">
            <h3 className="text-sm font-bold text-[#111827] flex items-center gap-1.5">
              <span>{item.icon}</span>
              <span>{item.title}</span>
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4b5563]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Moodboard & Inspiração */}
      <div>
        <h3 className="text-sm sm:text-base font-bold text-[#111827] mb-2.5 sm:mb-3">
          Moodboard &amp; Inspiração
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {MOODBOARD.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className={`group relative aspect-[4/3] sm:aspect-auto sm:h-28 rounded-xl overflow-hidden border border-[#d8e1ea] hover:border-[#94a6b7] shadow-2xs ${item.bg} flex items-center justify-center transition-colors`}>
              {!moodErrors[item.id] ? (
                <img
                  src={item.image}
                  alt={item.label}
                  onError={() =>
                    setMoodErrors((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="flex flex-col items-center text-center px-2 text-[#4a607a]">
                  <span className="text-2xl">{item.fallback}</span>
                  <span className="text-[10.5px] font-medium mt-1 leading-tight">
                    {item.label}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SobreMimSection;
