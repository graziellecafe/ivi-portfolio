import { useState } from "react";
import { motion } from "framer-motion";

const TAGS = [
  "Identidade Visual",
  "Banners",
  "Direção Criativa",
  "Design Digital",
  "Ilustração",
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
    label: "Cisne MOON",
    image: "/assets/cisne.png",
    bg: "bg-[#eef3f7]",
    fit: "object-contain p-2",
    fallback: "🦢",
  },
  {
    id: "m2",
    label: "Identidade",
    image: "/assets/projeto-01.jpg",
    bg: "bg-[#dce5ee]",
    fit: "object-cover",
    fallback: "🎀",
  },
  {
    id: "m3",
    label: "Banners",
    image: "/assets/projeto-02.jpg",
    bg: "bg-[#dce5ee]",
    fit: "object-cover",
    fallback: "✨",
  },
  {
    id: "m4",
    label: "Paleta #dae3ea",
    image: "",
    bg: "bg-gradient-to-br from-[#dae3ea] to-[#94a6b7]",
    fit: "",
    fallback: "🐚",
  },
];

export function SobreMimSection() {
  const [photoError, setPhotoError] = useState(false);
  const [moodErrors, setMoodErrors] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-5">
      {/* Card Principal Sobre Mim */}
      <div className="rounded-2xl bg-[#eef3f7] border border-[#d0dce7] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5">
          {/* Textos e Tags */}
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl sm:text-[26px] font-bold text-[#141c2b] tracking-tight">
              Olá, eu sou a Ivi <span className="inline-block">✨</span>
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#4b5563]">
              Designer Gráfica &amp; Fundadora da MOON
            </p>

            <p className="mt-3 text-[13.5px] leading-relaxed text-[#374151]">
              Apaixonada por criar identidades visuais delicadas, memoráveis e
              cheias de personalidade. Fundei a <strong>MOON</strong> para
              transformar ideias e sonhos em projetos visuais únicos, unindo
              leveza, estética refinada e design contemporâneo.
            </p>

            {/* Tags */}
            <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/85 border border-[#d0dce7] text-[11.5px] font-medium text-[#374151]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Foto Redonda da Ivi */}
          <div className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white shadow-md bg-[#dae3ea] overflow-hidden flex items-center justify-center">
            {!photoError ? (
              <img
                src="/assets/ivi.jpg"
                alt="Foto da Ivi"
                onError={() => setPhotoError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-4xl">🦢</span>
            )}
          </div>
        </div>
      </div>

      {/* 3 Cards de Destaque: Filosofia, Especialidade e Inspiração */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {HIGHLIGHTS.map((item) => (
          <motion.div
            key={item.title}
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#94a6b7] p-4 transition-colors">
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
        <h3 className="text-base font-bold text-[#111827] mb-3">
          Moodboard &amp; Inspiração
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MOODBOARD.map((item) => (
            <div
              key={item.id}
              className={`group relative h-24 rounded-xl overflow-hidden border border-[#d8e1ea] ${item.bg} flex items-center justify-center`}>
              {item.image && !moodErrors[item.id] ? (
                <img
                  src={item.image}
                  alt={item.label}
                  onError={() =>
                    setMoodErrors((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className={`w-full h-full ${item.fit} group-hover:scale-105 transition-transform duration-300`}
                />
              ) : (
                <div className="flex flex-col items-center text-white/95">
                  <span className="text-2xl">{item.fallback}</span>
                  <span className="text-[10.5px] font-medium mt-1">
                    {item.label}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SobreMimSection;
