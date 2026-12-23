import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Palette,
  Wand2,
  Heart,
  RefreshCw,
  ArrowRight,
  Check,
} from "lucide-react";
import type { SectionId } from "../../types";

interface InicioSectionProps {
  onNavigate: (section: SectionId) => void;
}

type DetailId = "tipografia" | "enfeites" | "respiro" | "texturas";
type ClueId = "print" | "baralho" | "musica" | "manias";

interface ColorSwatch {
  hex: string;
  name: string;
  meaning: string;
  isDark?: boolean;
}

interface ColorVibe {
  id: string;
  name: string;
  colors: ColorSwatch[];
  note: string;
  tint: string;
}

const COLOR_VIBES: ColorVibe[] = [
  {
    id: "lua",
    name: "Lua & Cisne",
    colors: [
      {
        hex: "#dae3ea",
        name: "Azul Gelo",
        meaning: "Traz leveza, calma e um respiro etéreo para a arte.",
      },
      {
        hex: "#94a6b7",
        name: "Azul Névoa",
        meaning: "Elegância suave para molduras, botões e detalhes.",
        isDark: true,
      },
      {
        hex: "#f8fafc",
        name: "Branco Pérola",
        meaning: "Ilumina a composição e destaca cada elemento.",
      },
      {
        hex: "#4a607a",
        name: "Azul Meia-Noite",
        meaning: "Contraste delicado que firma títulos sem pesar.",
        isDark: true,
      },
    ],
    note: "Calma, delicadeza perolada e um toque de conto de fadas.",
    tint: "bg-[#eef3f7]",
  },
  {
    id: "mistico",
    name: "Místico",
    colors: [
      {
        hex: "#1e1824",
        name: "Noite Profunda",
        meaning: "Cria atmosfera dramática e foco total no oráculo.",
        isDark: true,
      },
      {
        hex: "#8f1d2c",
        name: "Rubi Veludo",
        meaning: "Força, magnetismo e presença marcante nos destaques.",
        isDark: true,
      },
      {
        hex: "#c77a96",
        name: "Rosé Encanto",
        meaning: "Suaviza o mistério com um toque feminino e poético.",
        isDark: true,
      },
      {
        hex: "#f2d398",
        name: "Luz de Vela",
        meaning: "Brilho dourado que guia o olhar pelos detalhes.",
      },
    ],
    note: "Intensidade, mistério e magnetismo para oráculos e baralhos.",
    tint: "bg-[#f6eff2]",
  },
  {
    id: "poetico",
    name: "Poético",
    colors: [
      {
        hex: "#f4e6ec",
        name: "Rosa Algodão",
        meaning: "Aconchego doce e romântico para marcas afetivas.",
      },
      {
        hex: "#d7a9bc",
        name: "Pétala Antiga",
        meaning: "Destaque delicado com ar nostálgico e artesanal.",
      },
      {
        hex: "#dce6f0",
        name: "Nuvem Serena",
        meaning: "Equilibra o rosa com frescor e suavidade visual.",
      },
      {
        hex: "#7e6f8c",
        name: "Lavanda Escura",
        meaning: "Profundidade sutil para textos e assinaturas.",
        isDark: true,
      },
    ],
    note: "Leveza afetiva para marcas doces, criativas e autorais.",
    tint: "bg-[#f7f1f5]",
  },
];

const DETAIL_NOTES: { id: DetailId; label: string; text: string }[] = [
  {
    id: "tipografia",
    label: "Tipografia",
    text: "A fonte certa já conta a personalidade da marca antes mesmo de alguém terminar de ler o nome.",
  },
  {
    id: "enfeites",
    label: "Laços & Molduras",
    text: "Um ornamento delicado no canto certo transforma uma arte simples em peça colecionável.",
  },
  {
    id: "respiro",
    label: "Respiro Visual",
    text: "Espaço também é design: deixa até um catálogo cheio de opções gostoso e fácil de ler.",
  },
  {
    id: "texturas",
    label: "Luz & Textura",
    text: "Texturas táteis, papel artesanal e luz suave dão aquela sensação de algo feito à mão.",
  },
];

const CLIENT_CLUES: {
  id: ClueId;
  emoji: string;
  title: string;
  text: string;
}[] = [
  {
    id: "print",
    emoji: "📸",
    title: "Print aleatório às 2h da manhã",
    text: 'Aquele print salvo no Pinterest que você achou "nada a ver" quase sempre esconde a estética perfeita do seu projeto.',
  },
  {
    id: "baralho",
    emoji: "🌙",
    title: "Energia do seu baralho ou signo",
    text: "Cada oráculo tem uma vibração própria — as cores e símbolos nascem direto dessa atmosfera.",
  },
  {
    id: "musica",
    emoji: "💡",
    title: "Uma música ou filme favorito",
    text: "Se o seu projeto fosse uma trilha sonora ou cena de filme, eu traduzo esse sentimento em forma, cor e ideia nova.",
  },
  {
    id: "manias",
    emoji: "🦢",
    title: "Suas pequenas manias & símbolos",
    text: "Conchas, pérolas, flores, cores que te dão paz: tudo que tem a sua cara ganha um cantinho especial na arte.",
  },
];

/** Laço de cetim azul encostado no canto superior direito do card */
function BlueSatinBow() {
  return (
    <motion.svg
      viewBox="0 0 96 84"
      initial={{ opacity: 0, scale: 0.45, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: 14 }}
      exit={{ opacity: 0, scale: 0.45, rotate: -10 }}
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      aria-hidden="true"
      className="pointer-events-none absolute -top-5 -right-4 z-30 w-14 h-12 drop-shadow-[0_6px_12px_rgba(100,126,152,0.38)] select-none"
      fill="none">
      <defs>
        <linearGradient
          id="bowLeft"
          x1="10"
          y1="16"
          x2="48"
          y2="42"
          gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eef5fc" />
          <stop offset="48%" stopColor="#b8cfe4" />
          <stop offset="100%" stopColor="#7f98b0" />
        </linearGradient>
        <linearGradient
          id="bowRight"
          x1="86"
          y1="16"
          x2="48"
          y2="42"
          gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#eef5fc" />
          <stop offset="50%" stopColor="#b8cfe4" />
          <stop offset="100%" stopColor="#7f98b0" />
        </linearGradient>
        <linearGradient
          id="bowTail"
          x1="48"
          y1="36"
          x2="48"
          y2="80"
          gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a6b7" />
          <stop offset="55%" stopColor="#c5d8ea" />
          <stop offset="100%" stopColor="#dce9f5" />
        </linearGradient>
      </defs>

      <path
        d="M44 40 C37 54 27 65 21 76 L31 72 L34 80 C40 67 45 55 48 42 Z"
        fill="url(#bowTail)"
        stroke="#7b93aa"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M52 40 C59 54 69 65 75 76 L65 72 L62 80 C56 67 51 55 48 42 Z"
        fill="url(#bowTail)"
        stroke="#7b93aa"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M46 35 C34 15 11 12 9 29 C8 42 26 48 45 39 Z"
        fill="url(#bowLeft)"
        stroke="#7b93aa"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M42 35 C32 24 19 23 17 31 C16 36 27 39 41 37"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M50 35 C62 15 85 12 87 29 C88 42 70 48 51 39 Z"
        fill="url(#bowRight)"
        stroke="#7b93aa"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M54 35 C64 24 77 23 79 31 C80 36 69 39 55 37"
        stroke="#ffffff"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect
        x="42"
        y="29"
        width="12"
        height="13"
        rx="5"
        fill="#a8bfd4"
        stroke="#7b93aa"
        strokeWidth="1.3"
      />
      <circle cx="48" cy="35.5" r="2.6" fill="#ffffff" fillOpacity="0.92" />
    </motion.svg>
  );
}

/** Concha do mar perolada encostada no canto superior direito do card */
function SeashellSticker() {
  return (
    <motion.svg
      viewBox="0 0 88 82"
      initial={{ opacity: 0, scale: 0.45, rotate: -14 }}
      animate={{ opacity: 1, scale: 1, rotate: 16 }}
      exit={{ opacity: 0, scale: 0.45, rotate: -14 }}
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      aria-hidden="true"
      className="pointer-events-none absolute -top-5 -right-4 z-30 w-13 h-12 drop-shadow-[0_6px_12px_rgba(100,126,152,0.38)] select-none"
      fill="none">
      <defs>
        <linearGradient
          id="shellBody"
          x1="16"
          y1="10"
          x2="72"
          y2="70"
          gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#f5ebf0" />
          <stop offset="72%" stopColor="#dae3ea" />
          <stop offset="100%" stopColor="#b2c5d8" />
        </linearGradient>
        <linearGradient
          id="shellBase"
          x1="28"
          y1="58"
          x2="60"
          y2="74"
          gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c7d8e8" />
          <stop offset="100%" stopColor="#8fa5ba" />
        </linearGradient>
      </defs>

      {/* Base da concha */}
      <path
        d="M32 61 L26 70 C34 73 54 73 62 70 L56 61 Z"
        fill="url(#shellBase)"
        stroke="#7b93aa"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Leque principal da concha */}
      <path
        d="M44 65 C22 65 9 47 12 30 C14 19 23 13 31 15 C35 9 41 8 44 10 C47 8 53 9 57 15 C65 13 74 19 76 30 C79 47 66 65 44 65 Z"
        fill="url(#shellBody)"
        stroke="#7b93aa"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Nervuras delicadas */}
      <path
        d="M44 63 V12 M44 63 L30 16 M44 63 L58 16 M44 63 L18 25 M44 63 L70 25 M44 63 L15 41 M44 63 L73 41"
        stroke="#94a6b7"
        strokeOpacity="0.65"
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      {/* Brilho perolado */}
      <path
        d="M27 28 C33 21 43 19 52 22"
        stroke="#ffffff"
        strokeOpacity="0.85"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Pérola na base */}
      <circle
        cx="44"
        cy="63"
        r="4.8"
        fill="#ffffff"
        stroke="#94a6b7"
        strokeWidth="1.1"
      />
      <circle cx="42.5" cy="61.5" r="1.4" fill="#dae3ea" />
    </motion.svg>
  );
}

/** Overlay de textura de papel amassado/artesanal para o modo "Luz & Textura" */
function CrumpledPaperOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-5 sm:-inset-7 z-20 overflow-hidden">
      {/* Granulação 3D de papel amassado via filtro SVG */}
      <svg className="w-full h-full opacity-[0.42] mix-blend-multiply">
        <defs>
          <filter
            id="crumpledPaperFilter"
            x="0%"
            y="0%"
            width="100%"
            height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.028"
              numOctaves="5"
              seed="7"
              result="noise"
            />
            <feDiffuseLighting
              in="noise"
              lightingColor="#fffaf2"
              surfaceScale="2.6"
              result="paperLight">
              <feDistantLight azimuth="48" elevation="58" />
            </feDiffuseLighting>
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#crumpledPaperFilter)" />
      </svg>

      {/* Vincos suaves diagonais simulando dobras de papel amassado */}
      <div
        className="absolute inset-0 opacity-65 mix-blend-multiply"
        style={{
          backgroundImage: [
            "linear-gradient(128deg, transparent 18%, rgba(148,166,183,0.16) 19.5%, rgba(255,255,255,0.45) 20.5%, transparent 23%)",
            "linear-gradient(36deg, transparent 42%, rgba(148,166,183,0.14) 43.2%, rgba(255,255,255,0.4) 44.2%, transparent 46%)",
            "linear-gradient(212deg, transparent 28%, rgba(148,166,183,0.15) 29.2%, rgba(255,255,255,0.38) 30%, transparent 32%)",
            "linear-gradient(164deg, transparent 67%, rgba(148,166,183,0.13) 68%, rgba(255,255,255,0.35) 69%, transparent 71%)",
            "radial-gradient(circle at 22% 28%, rgba(255,252,245,0.35), transparent 55%)",
            "radial-gradient(circle at 80% 74%, rgba(218,227,234,0.32), transparent 50%)",
          ].join(", "),
        }}
      />
    </motion.div>
  );
}

export function InicioSection({ onNavigate }: InicioSectionProps) {
  const [bannerError, setBannerError] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const [vibeIndex, setVibeIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState<number | null>(
    null
  );
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeDetailId, setActiveDetailId] = useState<DetailId | null>(null);
  const [clueIndex, setClueIndex] = useState(0);

  // Estado do flash da câmera no card "Print aleatório às 2h da manhã"
  const [flashCount, setFlashCount] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);
  const flashTimerRef = useRef<number | null>(null);

  const activeVibe = COLOR_VIBES[vibeIndex];
  const activeColor =
    selectedColorIndex !== null ? activeVibe.colors[selectedColorIndex] : null;
  const isAlchemyDark = Boolean(activeColor?.isDark);
  const activeDetail =
    DETAIL_NOTES.find((item) => item.id === activeDetailId) ?? null;
  const activeClue = CLIENT_CLUES[clueIndex];

  // Flags dos efeitos visuais de "Amor pelos Detalhes"
  const isTipografia = activeDetailId === "tipografia";
  const isEnfeites = activeDetailId === "enfeites";
  const isRespiro = activeDetailId === "respiro";
  const isTexturas = activeDetailId === "texturas";

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const triggerCameraFlash = () => {
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    setFlashCount((c) => c + 1);
    setIsFlashing(true);
    flashTimerRef.current = window.setTimeout(() => {
      setIsFlashing(false);
    }, 460);
  };

  const handleSelectVibe = (idx: number) => {
    setVibeIndex(idx);
    setSelectedColorIndex(null);
  };

  const handleSelectColor = (idx: number) => {
    setSelectedColorIndex((prev) => (prev === idx ? null : idx));
  };

  const handleToggleDetail = (id: DetailId) => {
    setActiveDetailId((prev) => (prev === id ? null : id));
  };

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  const selectClue = (idx: number) => {
    setClueIndex(idx);
    if (CLIENT_CLUES[idx].id === "print") {
      triggerCameraFlash();
    }
  };

  const nextClue = () => {
    const nextIdx = (clueIndex + 1) % CLIENT_CLUES.length;
    selectClue(nextIdx);
  };

  const handleClueCardClick = () => {
    if (activeClue.id === "print") {
      triggerCameraFlash();
    }
  };

  return (
    <div
      className={`relative transition-all duration-500 pr-1 ${
        isRespiro ? "space-y-7 py-1" : "space-y-5"
      }`}>
      {/* Textura de papel amassado cobrindo a página quando "Luz & Textura" está ativo */}
      <AnimatePresence>
        {isTexturas && <CrumpledPaperOverlay key="crumpled-paper" />}
      </AnimatePresence>

      {/* Banner Principal MOON */}
      <div
        className={`relative overflow-hidden rounded-2xl border bg-[#e6eef4] transition-all duration-500 ${
          isRespiro ? "px-6 py-6 sm:px-8 sm:py-7" : "px-5 py-5 sm:px-7 sm:py-6"
        } ${
          isEnfeites
            ? "border-[#94a6b7] ring-2 ring-[#dae3ea] ring-offset-2 shadow-[0_10px_24px_rgba(148,166,183,0.22)]"
            : isTexturas
              ? "border-[#c5cfd8] shadow-[0_12px_28px_rgba(120,136,152,0.28)]"
              : "border-[#d0dce7] shadow-xs"
        }`}>
        {!bannerError && (
          <img
            src="/assets/banner-conchas.jpg"
            alt=""
            onError={() => setBannerError(true)}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-85"
          />
        )}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isTexturas
              ? "bg-gradient-to-tr from-[#faf6ef]/45 via-white/25 to-[#eef3f7]/45"
              : "bg-gradient-to-r from-white/35 via-white/20 to-white/35"
          }`}
        />

        {isEnfeites && (
          <div className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-white/85" />
        )}

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo MOON */}
          <div className="flex items-center justify-center sm:justify-start shrink-0">
            {!logoError ? (
              <img
                src="/assets/moon-logo.png"
                alt="Logo MOON"
                onError={() => setLogoError(true)}
                className="h-14 sm:h-16 w-auto object-contain drop-shadow-sm"
              />
            ) : (
              <span className="text-3xl font-serif font-bold tracking-wider text-[#4a607a]">
                MOON
              </span>
            )}
          </div>

          {/* Saudação Central */}
          <div className="text-center">
            <h1
              className={`text-2xl sm:text-[28px] font-bold text-[#141c2b] leading-tight transition-all duration-300 ${
                isTipografia
                  ? "font-serif italic tracking-wide text-[#2c3e55]"
                  : "tracking-tight"
              }`}>
              Olá! Sou a Ivi <span className="inline-block not-italic">👋</span>
            </h1>
            <p
              className={`mt-1 text-xs sm:text-sm font-medium text-[#374151] flex items-center justify-center gap-1.5 transition-all duration-300 ${
                isTipografia ? "tracking-widest uppercase text-[11px]" : ""
              }`}>
              <span>Designer</span>
              <span className="text-[#4a607a]">★</span>
              <span>Comissões Abertas</span>
            </p>
          </div>

          {/* Foto / Avatar Redondo */}
          <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-md bg-[#eef3f7] overflow-hidden flex items-center justify-center">
            {!avatarError ? (
              <img
                src="/assets/ivi.jpg"
                alt="Ivi"
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-3xl">🦢</span>
            )}
          </div>
        </div>
      </div>

      {/* Frase de assinatura */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2
            className={`text-base sm:text-lg font-bold text-[#141c2b] flex items-center gap-1.5 transition-all duration-300 ${
              isTipografia ? "font-serif italic tracking-wide" : ""
            }`}>
            <span>Nos bastidores de cada criação</span>
            <Sparkles className="w-4 h-4 text-[#94a6b7]" />
          </h2>
          <p
            className={`text-xs sm:text-[13px] text-[#4b5563] transition-all duration-300 ${
              isRespiro ? "leading-loose mt-1" : ""
            }`}>
            Nenhuma arte nasce de molde pronto — clique nos bloquinhos abaixo
            para ver cada detalhe ganhar vida.
          </p>
        </div>

        {activeDetail && (
          <button
            type="button"
            onClick={() => setActiveDetailId(null)}
            className="self-start sm:self-center px-2.5 py-1 rounded-full bg-[#eef3f7] hover:bg-[#dae3ea] text-[10.5px] font-semibold text-[#4a607a] transition-colors cursor-pointer shrink-0">
            Efeito: {activeDetail.label} ×
          </button>
        )}
      </div>

      {/* 3 Widgets Interativos de Ateliê */}
      <div
        className={`relative z-10 grid grid-cols-1 md:grid-cols-3 transition-all duration-500 ${
          isRespiro ? "gap-5" : "gap-3.5"
        }`}>
        {/* 1. Alquimia das Cores (muda a cor da própria caixinha conforme a bolinha clicada!) */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          style={activeColor ? { backgroundColor: activeColor.hex } : undefined}
          className={`rounded-2xl border flex flex-col justify-between transition-all duration-500 ${
            !activeColor ? activeVibe.tint : ""
          } ${isRespiro ? "p-5" : "p-4"} ${
            isAlchemyDark
              ? "border-white/30 shadow-[0_12px_28px_rgba(20,28,43,0.24)]"
              : isTexturas
                ? "border-[#c5cfd8] shadow-[0_10px_24px_rgba(120,136,152,0.2)]"
                : "border-[#dce5ee] hover:border-[#94a6b7]"
          }`}>
          <div>
            <button
              type="button"
              onClick={() => setSelectedColorIndex(null)}
              className={`text-sm font-bold flex items-center gap-1.5 cursor-pointer text-left transition-colors duration-300 ${
                isAlchemyDark ? "text-white" : "text-[#141c2b]"
              } ${isTipografia ? "font-serif italic text-[15px]" : ""}`}>
              <Palette
                className={`w-4 h-4 transition-colors duration-300 ${
                  isAlchemyDark ? "text-white/90" : "text-[#94a6b7]"
                }`}
              />
              <span>Alquimia das Cores</span>
            </button>

            {/* Seletor de vibes */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {COLOR_VIBES.map((vibe, idx) => {
                const isSelected = idx === vibeIndex;
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => handleSelectVibe(idx)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      isAlchemyDark
                        ? isSelected
                          ? "bg-white text-[#141c2b] shadow-2xs"
                          : "bg-white/20 text-white border border-white/35 hover:bg-white/30"
                        : isSelected
                          ? "bg-[#94a6b7] text-white shadow-2xs"
                          : "bg-white/85 text-[#4b5563] border border-[#dce5ee] hover:border-[#94a6b7]"
                    }`}>
                    {vibe.name}
                  </button>
                );
              })}
            </div>

            {/* Bolinhas da paleta clicáveis */}
            <div className="mt-3.5 flex items-center gap-2.5">
              {activeVibe.colors.map((swatch, idx) => {
                const isColorSelected = selectedColorIndex === idx;
                return (
                  <motion.button
                    key={`${activeVibe.id}-${swatch.hex}`}
                    type="button"
                    initial={{ scale: 0.75, opacity: 0 }}
                    animate={{
                      scale: isColorSelected ? 1.15 : 1,
                      opacity: 1,
                    }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => handleSelectColor(idx)}
                    title={`${swatch.name} (${swatch.hex})`}
                    aria-label={`Selecionar cor ${swatch.name}`}
                    aria-pressed={isColorSelected}
                    style={{ backgroundColor: swatch.hex }}
                    className={`w-7 h-7 rounded-full border-2 border-white shadow-sm cursor-pointer transition-shadow ${
                      isColorSelected
                        ? isAlchemyDark
                          ? "ring-2 ring-white ring-offset-2 ring-offset-black/15"
                          : "ring-2 ring-[#4a607a] ring-offset-2 ring-offset-white/80"
                        : "ring-1 ring-black/15 hover:ring-white"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Nota da vibe OU detalhes da bolinha selecionada */}
          <div className="mt-3 rounded-xl bg-white/92 backdrop-blur-sm border border-white/80 p-2.5 min-h-[68px] flex flex-col justify-center shadow-2xs">
            <AnimatePresence mode="wait">
              {activeColor ? (
                <motion.div
                  key={`${activeVibe.id}-${activeColor.hex}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] font-bold text-[#141c2b] flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                        style={{ backgroundColor: activeColor.hex }}
                      />
                      {activeColor.name}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopyHex(activeColor.hex)}
                      title="Copiar código da cor"
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#eef3f7] hover:bg-[#dae3ea] text-[10px] font-mono font-semibold text-[#4a607a] transition-colors cursor-pointer">
                      {copiedHex === activeColor.hex ? (
                        <>
                          <Check className="w-2.5 h-2.5 text-emerald-600" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <span>{activeColor.hex}</span>
                      )}
                    </button>
                  </div>

                  <p className="text-[11.5px] leading-snug text-[#4b5563]">
                    {activeColor.meaning}
                  </p>
                </motion.div>
              ) : (
                <motion.p
                  key={activeVibe.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className={`text-xs text-[#4b5563] ${
                    isRespiro ? "leading-loose" : "leading-relaxed"
                  }`}>
                  {activeVibe.note}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 2. Amor pelos Detalhes */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className={`relative rounded-2xl border flex flex-col justify-between transition-all duration-500 ${
            isRespiro
              ? "p-5 bg-white"
              : isTexturas
                ? "p-4 bg-[#fcfaf5]/95"
                : "p-4 bg-[#f8fafc]"
          } ${
            isEnfeites
              ? "border-[#94a6b7] ring-2 ring-[#dae3ea] ring-offset-2 shadow-[0_12px_28px_rgba(148,166,183,0.28)]"
              : isTexturas
                ? "border-[#c5cfd8] shadow-[0_12px_28px_rgba(120,136,152,0.24)]"
                : "border-[#dce5ee] hover:border-[#94a6b7]"
          }`}>
          {/* Laço azul encostado no canto superior direito */}
          <AnimatePresence>
            {isEnfeites && <BlueSatinBow key="satin-bow" />}
          </AnimatePresence>

          {/* Moldura interna delicada quando "Laços & Molduras" está ativo */}
          {isEnfeites && (
            <>
              <div className="pointer-events-none absolute inset-1.5 rounded-xl border border-dashed border-[#94a6b7]/65" />
              <span className="pointer-events-none absolute bottom-1.5 left-2.5 text-[10px] text-[#94a6b7]">
                ✦
              </span>
              <span className="pointer-events-none absolute bottom-1.5 right-2.5 text-[10px] text-[#94a6b7]">
                ✦
              </span>
            </>
          )}

          <div className="relative z-10">
            <h3
              className={`text-sm font-bold text-[#141c2b] flex items-center gap-1.5 transition-all duration-300 ${
                isTipografia
                  ? "font-serif italic text-[15px] tracking-wide"
                  : ""
              }`}>
              <Wand2 className="w-4 h-4 text-[#94a6b7]" />
              <span>Amor pelos Detalhes</span>
            </h3>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {DETAIL_NOTES.map((item) => {
                const isSelected = activeDetailId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggleDetail(item.id)}
                    aria-pressed={isSelected}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#94a6b7] text-white shadow-2xs"
                        : "bg-white text-[#4b5563] border border-[#dce5ee] hover:border-[#94a6b7]"
                    }`}>
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`relative z-10 mt-3 rounded-xl border transition-all duration-500 min-h-[78px] flex items-center ${
              isRespiro
                ? "bg-[#f8fafc] border-[#e6edf3] p-4"
                : "bg-white/90 border-[#e6edf3] p-3"
            }`}>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeDetail?.id ?? "default"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className={`text-[#374151] transition-all duration-300 ${
                  isTipografia
                    ? "font-serif italic text-[13.5px] leading-relaxed text-[#2c3e55]"
                    : isRespiro
                      ? "text-xs leading-loose tracking-wide"
                      : "text-xs leading-relaxed"
                }`}>
                <span className="text-[#94a6b7] mr-1 not-italic">✦</span>
                {activeDetail
                  ? activeDetail.text
                  : "Clique em um dos detalhes acima e veja o visual da página se transformar na hora."}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 3. Sua História no Design */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className={`relative rounded-2xl border flex flex-col justify-between transition-all duration-500 ${
            isRespiro
              ? "p-5 bg-white"
              : isTexturas
                ? "p-4 bg-[#fcfaf5]/95"
                : "p-4 bg-[#f8fafc]"
          } ${
            activeClue.id === "manias"
              ? "border-[#94a6b7] shadow-[0_12px_28px_rgba(148,166,183,0.24)]"
              : isTexturas
                ? "border-[#c5cfd8] shadow-[0_10px_24px_rgba(120,136,152,0.2)]"
                : "border-[#dce5ee] hover:border-[#94a6b7]"
          }`}>
          {/* Concha do mar grudada no canto superior direito quando "Suas pequenas manias & símbolos" está ativa */}
          <AnimatePresence>
            {activeClue.id === "manias" && (
              <SeashellSticker key="seashell-sticker" />
            )}
          </AnimatePresence>

          {/* Flash de luz de câmera sobre o card quando "Print aleatório às 2h da manhã" é clicado/selecionado */}
          <AnimatePresence>
            {isFlashing && (
              <motion.div
                key={`camera-flash-${flashCount}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.96, 0.45, 0] }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.44,
                  times: [0, 0.14, 0.4, 1],
                  ease: "easeOut",
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 rounded-2xl bg-white shadow-[0_0_45px_rgba(255,255,255,0.95)]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 26% 34%, #ffffff 0%, rgba(255,255,255,0.92) 38%, rgba(218,227,234,0.35) 100%)",
                }}
              />
            )}
          </AnimatePresence>

          <div>
            <div className="flex items-center justify-between gap-2">
              <h3
                className={`text-sm font-bold text-[#141c2b] flex items-center gap-1.5 transition-all duration-300 ${
                  isTipografia ? "font-serif italic text-[15px]" : ""
                }`}>
                <Heart className="w-4 h-4 text-[#94a6b7]" />
                <span>Sua História no Design</span>
              </h3>
              <button
                type="button"
                onClick={nextClue}
                title="Ver outra curiosidade"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#eef3f7] hover:bg-[#dae3ea] text-[10px] font-semibold text-[#4a607a] transition-colors cursor-pointer">
                <RefreshCw className="w-2.5 h-2.5" />
                <span>Outra</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeClue.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                onClick={handleClueCardClick}
                className={`mt-3 rounded-xl bg-white border border-[#e6edf3] transition-colors ${
                  isRespiro ? "p-3.5" : "p-3"
                } ${
                  activeClue.id === "print"
                    ? "cursor-pointer hover:border-[#94a6b7]"
                    : ""
                }`}>
                <p
                  className={`text-xs font-bold text-[#141c2b] flex items-center gap-1.5 ${
                    isTipografia ? "font-serif italic text-[13px]" : ""
                  }`}>
                  {activeClue.id === "print" ? (
                    <motion.span
                      key={`cam-${flashCount}`}
                      initial={{ scale: 1 }}
                      animate={
                        flashCount > 0
                          ? { scale: [1, 1.35, 0.9, 1], rotate: [0, -10, 6, 0] }
                          : { scale: 1 }
                      }
                      transition={{ duration: 0.35 }}
                      className="inline-block not-italic text-sm">
                      {activeClue.emoji}
                    </motion.span>
                  ) : activeClue.id === "musica" ? (
                    <motion.span
                      animate={{
                        scale: [1, 1.14, 1],
                        filter: [
                          "drop-shadow(0 0 2px rgba(250,204,21,0.45))",
                          "drop-shadow(0 0 8px rgba(250,204,21,0.95))",
                          "drop-shadow(0 0 2px rgba(250,204,21,0.45))",
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="inline-block not-italic text-sm">
                      {activeClue.emoji}
                    </motion.span>
                  ) : (
                    <span className="not-italic text-sm">
                      {activeClue.emoji}
                    </span>
                  )}
                  <span>{activeClue.title}</span>
                </p>

                <p
                  className={`mt-1.5 text-[11.5px] text-[#4b5563] ${
                    isRespiro ? "leading-loose" : "leading-relaxed"
                  }`}>
                  {activeClue.text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores clicáveis + dica sutil */}
          <div className="mt-2.5 flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1.5">
              {CLIENT_CLUES.map((clue, idx) => (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => selectClue(idx)}
                  aria-label={`Ver ${clue.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === clueIndex
                      ? "w-5 bg-[#94a6b7]"
                      : "w-1.5 bg-[#dae3ea] hover:bg-[#b8cde0]"
                  }`}
                />
              ))}
            </div>
            <p className="text-[10.5px] text-[#64748b] text-center">
              {activeClue.id === "print"
                ? "Clique no card para dar o clique 📸"
                : `Curiosidade ${clueIndex + 1} de ${CLIENT_CLUES.length} • tudo vira pista criativa`}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Barra delicada de atalho para Projetos e Contato */}
      <div
        className={`relative z-10 rounded-2xl bg-[#eef3f7]/85 border border-[#dce5ee] px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 transition-all duration-500 ${
          isEnfeites ? "border-[#94a6b7]/70" : ""
        }`}>
        <p
          className={`text-xs sm:text-[13px] font-medium text-[#374151] text-center sm:text-left ${
            isTipografia ? "font-serif italic text-sm" : ""
          }`}>
          ✨ Quer ver essa magia ganhando forma nas cartas de serviço?
        </p>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("projetos")}
            className="px-4 py-2 rounded-xl bg-[#94a6b7] hover:brightness-95 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs">
            <span>Explorar Projetos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contato")}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#f8fafc] border border-[#d0dce7] text-[#334155] text-xs font-semibold transition-colors cursor-pointer">
            Chamar na DM 💌
          </button>
        </div>
      </div>
    </div>
  );
}

export default InicioSection;
