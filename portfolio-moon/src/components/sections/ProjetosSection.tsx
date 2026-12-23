import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  RotateCw,
  Maximize2,
  X,
  ArrowRight,
} from "lucide-react";
import type { SectionId } from "../../types";

interface ProjetosSectionProps {
  onNavigate: (section: SectionId) => void;
  onClose: () => void;
}

interface GalleryItem {
  image: string;
  title: string;
  subtitle: string;
}

interface ServiceCardData {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  cardImage: string;
  description: string;
  audience: string;
  includes: string[];
  gallery?: GalleryItem[];
  behanceUrl?: string;
}

const BEHANCE_CATALOGOS_URL =
  "https://www.behance.net/gallery/255209455/designs-de-catalogos";

const SERVICES: ServiceCardData[] = [
  {
    id: "identidade",
    number: "01",
    title: "Identidade Visual",
    shortLabel: "Identidade",
    cardImage: "/assets/carta-identidade.jpg",
    description:
      "Universo visual completo para marcas marcantes, delicadas e cheias de personalidade.",
    audience: "Esotérico • Beleza • Moda • Papelaria",
    includes: [
      "Logotipo principal & variação",
      "Paleta de cores & tipografia",
      "Elementos gráficos exclusivos",
      "Guia básico de aplicação",
    ],
  },
  {
    id: "social",
    number: "02",
    title: "Social Mídia",
    shortLabel: "Social Mídia",
    cardImage: "/assets/carta-social.jpg",
    description:
      "Direção estética e organização visual para manter seu perfil harmônico e atrativo.",
    audience: "Criadores • Lojas • Marcas Autorais",
    includes: [
      "Planejamento visual do feed",
      "Capas de destaques & perfil",
      "Padrão estético coerente",
      "Artes prontas para publicar",
    ],
  },
  {
    id: "posts",
    number: "03",
    title: "Posts para Instagram",
    shortLabel: "Posts",
    cardImage: "/assets/carta-posts.jpg",
    description:
      "Peças criativas para destacar lançamentos, conteúdos e promoções no feed e stories.",
    audience: "Feed • Carrosséis • Stories",
    includes: [
      "Artes únicas ou carrosséis",
      "Templates personalizados",
      "Títulos & hierarquia visual",
      "Alta resolução para postar",
    ],
  },
  {
    id: "cartomantes",
    number: "04",
    title: "Cartomantes",
    shortLabel: "Cartomantes",
    cardImage: "/assets/carta-cartomantes.jpg",
    description:
      "Catálogos temáticos, perfil e banners sob medida para a energia do seu baralho ou oráculo.",
    audience: "Catálogos • Perfil • Banners",
    includes: [
      "Catálogos de métodos e valores",
      "Identidade para foto de perfil",
      "Banners de agenda e avisos",
    ],
    behanceUrl: BEHANCE_CATALOGOS_URL,
    gallery: [
      {
        image: "/assets/cartomantes-01.png",
        title: "Baralho Exu Pinga Fogo",
        subtitle: "Catálogo temático • @luizadmenina",
      },
      {
        image: "/assets/cartomantes-02.jpg",
        title: "Pedido de Vela",
        subtitle: "Catálogo temático • Estrelinha Azul Tarot",
      },
      {
        image: "/assets/cartomantes-03.jpg",
        title: "Baralho Dona Menina",
        subtitle: "Catálogo temático • @luizadmenina",
      },
    ],
  },
  {
    id: "flyers",
    number: "05",
    title: "Flyers",
    shortLabel: "Flyers",
    cardImage: "/assets/carta-flyers.jpg",
    description:
      "Artes de divulgação encantadoras para eventos, lives, promoções e agendas abertas.",
    audience: "Divulgação • Eventos • Digital",
    includes: [
      "Layout vertical ou quadrado",
      "Composição temática sob medida",
      "Destaque claro para datas e valores",
      "Entrega em alta resolução",
    ],
  },
  {
    id: "fidelidade",
    number: "06",
    title: "Cartão Fidelidade",
    shortLabel: "Fidelidade",
    cardImage: "/assets/carta-fidelidade.jpg",
    description:
      "Um mimo visual para encantar clientes recorrentes e deixar cada pedido ainda mais especial.",
    audience: "Papelaria • Lojas • Atendimento",
    includes: [
      "Arte frente e verso personalizada",
      "Versão digital ou para impressão",
      "Campos delicados de marcação",
      "Harmonia com a identidade da marca",
    ],
  },
  {
    id: "thankyou",
    number: "07",
    title: "Thank You Card",
    shortLabel: "Thank You",
    cardImage: "/assets/carta-thankyou.jpg",
    description:
      "Cartões de agradecimento afetivos para transformar o unboxing em uma experiência memorável.",
    audience: "Pedidos • Embalagens • Papelaria",
    includes: [
      "Mensagem e assinatura personalizadas",
      "Moldura delicada na estética da loja",
      "Espaço para cupom ou @ das redes",
      "Arquivo pronto para gráfica/digital",
    ],
  },
];

const DEFAULT_ACTIVE_INDEX = 3; // Cartomantes no centro

function getCircularOffset(
  index: number,
  activeIndex: number,
  total: number
): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function getFanStyle(offset: number, stageWidth: number) {
  const isCompactMobile = stageWidth < 520;

  const step1 = isCompactMobile
    ? Math.min(108, Math.max(70, stageWidth * 0.25))
    : Math.min(205, Math.max(95, stageWidth * 0.19));
  const step2 = isCompactMobile
    ? Math.min(148, Math.max(96, stageWidth * 0.35))
    : Math.min(290, Math.max(130, stageWidth * 0.27));
  const step3 = isCompactMobile
    ? Math.min(176, Math.max(112, stageWidth * 0.42))
    : Math.min(360, Math.max(160, stageWidth * 0.34));

  switch (offset) {
    case 0:
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
    case -1:
      return {
        x: -step1,
        y: 12,
        scale: isCompactMobile ? 0.82 : 0.84,
        rotate: -6,
        opacity: isCompactMobile ? 0.88 : 0.96,
        zIndex: 20,
      };
    case 1:
      return {
        x: step1,
        y: 12,
        scale: isCompactMobile ? 0.82 : 0.84,
        rotate: 6,
        opacity: isCompactMobile ? 0.88 : 0.96,
        zIndex: 20,
      };
    case -2:
      return {
        x: -step2,
        y: 22,
        scale: isCompactMobile ? 0.7 : 0.75,
        rotate: -11,
        opacity: isCompactMobile ? 0.45 : 0.86,
        zIndex: 14,
      };
    case 2:
      return {
        x: step2,
        y: 22,
        scale: isCompactMobile ? 0.7 : 0.75,
        rotate: 11,
        opacity: isCompactMobile ? 0.45 : 0.86,
        zIndex: 14,
      };
    case -3:
      return {
        x: -step3,
        y: 32,
        scale: isCompactMobile ? 0.6 : 0.66,
        rotate: -16,
        opacity: isCompactMobile ? 0.18 : 0.72,
        zIndex: 10,
      };
    default:
      return {
        x: step3,
        y: 32,
        scale: isCompactMobile ? 0.6 : 0.66,
        rotate: 16,
        opacity: isCompactMobile ? 0.18 : 0.72,
        zIndex: 10,
      };
  }
}

/** Linha luminosa horizontal — metade de trás (atrás da carta) e metade da frente (na frente da carta) */
function HorizontalLightRing({
  layer,
  intensified,
  uid,
}: {
  layer: "back" | "front";
  intensified: boolean;
  uid: string;
}) {
  const isBack = layer === "back";

  return (
    <motion.svg
      viewBox="0 0 420 200"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: intensified ? (isBack ? 0.85 : 1) : isBack ? 0.6 : 0.9,
        scale: intensified ? 1.04 : 1,
      }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[144%] sm:w-[168%] h-[68%] overflow-visible ${
        isBack ? "z-0" : "z-20"
      }`}>
      <defs>
        <filter
          id={`ringGlow-${layer}-${uid}`}
          x="-35%"
          y="-35%"
          width="170%"
          height="170%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient
          id={`ringGrad-${layer}-${uid}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%">
          <stop offset="0%" stopColor="#b8d9f8" stopOpacity="0.45" />
          <stop offset="30%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#d6ecff" stopOpacity="1" />
          <stop offset="80%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#94a6b7" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      <g transform="rotate(-11 210 100)">
        {isBack ? (
          <>
            <path
              d="M 18 100 A 192 52 0 0 1 402 100"
              fill="none"
              stroke="#b8d9f8"
              strokeWidth={intensified ? "7" : "5"}
              strokeOpacity="0.45"
              strokeLinecap="round"
              filter={`url(#ringGlow-${layer}-${uid})`}
            />
            <path
              d="M 18 100 A 192 52 0 0 1 402 100"
              fill="none"
              stroke={`url(#ringGrad-${layer}-${uid})`}
              strokeWidth={intensified ? "2.4" : "1.9"}
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path
              d="M 402 100 A 192 52 0 0 1 18 100"
              fill="none"
              stroke="#9fd4ff"
              strokeWidth={intensified ? "8" : "6"}
              strokeOpacity="0.55"
              strokeLinecap="round"
              filter={`url(#ringGlow-${layer}-${uid})`}
            />
            <path
              d="M 402 100 A 192 52 0 0 1 18 100"
              fill="none"
              stroke={`url(#ringGrad-${layer}-${uid})`}
              strokeWidth={intensified ? "3" : "2.3"}
              strokeLinecap="round"
              filter={`url(#ringGlow-${layer}-${uid})`}
            />

            <motion.path
              animate={{ opacity: [0.65, 1, 0.65], scale: [0.9, 1.15, 0.9] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "62px 131px" }}
              d="M 62 121 L 64.2 128.8 L 72 131 L 64.2 133.2 L 62 141 L 59.8 133.2 L 52 131 L 59.8 128.8 Z"
              fill="#ffffff"
              filter={`url(#ringGlow-${layer}-${uid})`}
            />
            <motion.path
              animate={{ opacity: [0.55, 1, 0.55], scale: [0.85, 1.15, 0.85] }}
              transition={{
                duration: 2.6,
                delay: 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "366px 124px" }}
              d="M 366 116 L 367.8 122.2 L 374 124 L 367.8 125.8 L 366 132 L 364.2 125.8 L 358 124 L 364.2 122.2 Z"
              fill="#ffffff"
              filter={`url(#ringGlow-${layer}-${uid})`}
            />
            <circle cx="242" cy="151" r="2.2" fill="#ffffff" />
            <circle cx="144" cy="148" r="1.6" fill="#e0f2ff" />
          </>
        )}
      </g>
    </motion.svg>
  );
}

export function ProjetosSection({ onNavigate, onClose }: ProjetosSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const zoomTouchStartRef = useRef<{ x: number; y: number } | null>(null);
  const [stageWidth, setStageWidth] = useState(1050);
  const [activeIndex, setActiveIndex] = useState(DEFAULT_ACTIVE_INDEX);
  const [isFlipped, setIsFlipped] = useState(false);
  const [galleryIndexByService, setGalleryIndexByService] = useState<
    Record<string, number>
  >({});
  const [frontErrors, setFrontErrors] = useState<Record<string, boolean>>({});
  const [galleryErrors, setGalleryErrors] = useState<Record<string, boolean>>(
    {}
  );
  const [zoomState, setZoomState] = useState<{
    items: GalleryItem[];
    index: number;
  } | null>(null);

  const total = SERVICES.length;
  const activeService = SERVICES[activeIndex];
  const activeGalleryIdx = galleryIndexByService[activeService.id] ?? 0;
  const activeGalleryItem = activeService.gallery?.[activeGalleryIdx];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => setStageWidth(el.clientWidth);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const goToIndex = (index: number) => {
    setActiveIndex((index + total) % total);
    setIsFlipped(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
    setIsFlipped(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
    setIsFlipped(false);
  };

  const getGalleryIndex = (serviceId: string) =>
    galleryIndexByService[serviceId] ?? 0;

  const stepGallery = (
    serviceId: string,
    galleryLength: number,
    delta: number
  ) => {
    setGalleryIndexByService((prev) => {
      const current = prev[serviceId] ?? 0;
      return {
        ...prev,
        [serviceId]: (current + delta + galleryLength) % galleryLength,
      };
    });
  };

  const openZoom = (items: GalleryItem[], index: number) => {
    setZoomState({ items, index });
  };

  const stepZoom = (delta: number) => {
    setZoomState((prev) => {
      if (!prev) return null;
      const nextIdx =
        (prev.index + delta + prev.items.length) % prev.items.length;
      return { ...prev, index: nextIdx };
    });
  };

  // Suporte a gesto de deslizar no celular (swipe) nas cartas e na mini-galeria
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      const delta = dx < 0 ? 1 : -1;
      if (
        isFlipped &&
        activeService.gallery &&
        activeService.gallery.length > 1
      ) {
        stepGallery(activeService.id, activeService.gallery.length, delta);
      } else if (delta > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Suporte a gesto de deslizar no celular dentro do zoom
  const handleZoomTouchStart = (e: React.TouchEvent) => {
    zoomTouchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleZoomTouchEnd = (e: React.TouchEvent) => {
    if (!zoomTouchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - zoomTouchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - zoomTouchStartRef.current.y;
    zoomTouchStartRef.current = null;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepZoom(dx < 0 ? 1 : -1);
    }
  };

  // Setas navegam nas cartas; se o zoom estiver aberto, ESC fecha só o zoom
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (zoomState) {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          setZoomState(null);
        }
        if (e.key === "ArrowLeft") stepZoom(-1);
        if (e.key === "ArrowRight") stepZoom(1);
        return;
      }
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [zoomState]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-30 pt-9 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:pb-[86px] px-3 sm:px-4 flex flex-col items-center justify-between bg-[#dae3ea]/14 backdrop-blur-[2.5px] select-none overflow-hidden">
      {/* Palco compacto com as 7 cartas flutuando sobre o Mac */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex-1 w-full max-w-5xl flex items-center justify-center touch-pan-y">
        {/* Seta Esquerda */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Carta anterior"
          className="absolute left-0 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/88 hover:bg-white border border-white/90 hover:border-[#94a6b7] text-[#334155] hover:text-[#111827] shadow-[0_8px_20px_rgba(100,118,135,0.26)] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md">
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Cartas em tamanho responsivo */}
        <div className="relative h-[clamp(238px,43dvh,355px)] max-w-[66vw] sm:max-w-none aspect-[3/4] mt-3 sm:mt-2">
          {SERVICES.map((service, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const isCenter = offset === 0;
            const fan = getFanStyle(offset, stageWidth);
            const currentGalleryIdx = getGalleryIndex(service.id);
            const currentGalleryItem = service.gallery?.[currentGalleryIdx];
            const galleryErrorKey = `${service.id}-${currentGalleryIdx}`;
            const cardFlipped = isCenter && isFlipped;

            return (
              <motion.div
                key={service.id}
                initial={false}
                animate={{
                  x: fan.x,
                  y: cardFlipped ? -4 : fan.y,
                  scale: cardFlipped
                    ? stageWidth < 520
                      ? 1.07
                      : 1.12
                    : fan.scale,
                  rotate: fan.rotate,
                  opacity: fan.opacity,
                  zIndex: fan.zIndex,
                }}
                whileHover={
                  !isCenter
                    ? { y: fan.y - 10, scale: fan.scale + 0.04, opacity: 1 }
                    : undefined
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 26,
                }}
                style={{
                  transformOrigin: "center bottom",
                  isolation: "isolate",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isCenter) {
                    setIsFlipped((prev) => !prev);
                  } else {
                    goToIndex(index);
                  }
                }}
                className="group absolute inset-0 cursor-pointer">
                {/* Selo "TOQUE PARA VIRAR" acima da carta central */}
                {isCenter && !cardFlipped && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-40 px-2.5 sm:px-3 py-0.5 rounded-full bg-white/95 border border-[#b8cde0] shadow-[0_4px_14px_rgba(100,118,135,0.26)] flex items-center gap-1 whitespace-nowrap">
                    <Sparkles className="w-3 h-3 text-[#94a6b7]" />
                    <span className="text-[9.5px] sm:text-[10px] font-bold tracking-wider uppercase text-[#4a607a]">
                      Toque para virar
                    </span>
                  </motion.div>
                )}

                {/* CAMADA 1 (z-0): Arco de TRÁS da linha luminosa horizontal */}
                <AnimatePresence>
                  {isCenter && (
                    <HorizontalLightRing
                      key={`back-${service.id}`}
                      layer="back"
                      intensified={cardFlipped}
                      uid={service.id}
                    />
                  )}
                </AnimatePresence>

                {/* CAMADA 2 (z-10): Container 3D da carta */}
                <div
                  className="relative z-10 w-full h-full"
                  style={{ perspective: 1400 }}>
                  <motion.div
                    initial={false}
                    animate={{ rotateY: cardFlipped ? 180 : 0 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative w-full h-full">
                    {/* FRENTE DA CARTA */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        pointerEvents: cardFlipped ? "none" : "auto",
                      }}
                      className={`absolute inset-0 rounded-2xl overflow-hidden bg-[#dae3ea] border-2 shadow-[0_18px_36px_rgba(80,100,120,0.3)] ${
                        isCenter ? "border-white" : "border-white/85"
                      }`}>
                      {!frontErrors[service.id] ? (
                        <img
                          src={service.cardImage}
                          alt={service.title}
                          onError={() =>
                            setFrontErrors((prev) => ({
                              ...prev,
                              [service.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover select-none"
                          draggable={false}
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-b from-[#eef3f7] to-[#dae3ea] p-4 flex flex-col items-center justify-center text-center border-4 border-white/70">
                          <span className="text-[10px] font-bold tracking-widest text-[#94a6b7]">
                            {service.number}
                          </span>
                          <Sparkles className="w-7 h-7 text-[#94a6b7] my-3" />
                          <h3 className="text-base sm:text-lg font-serif font-bold text-[#2c384a]">
                            {service.title}
                          </h3>
                          <p className="text-[11px] text-[#4b5563] mt-1">
                            {service.audience}
                          </p>
                        </div>
                      )}

                      <div className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-12" />
                    </div>

                    {/* VERSO DA CARTA */}
                    <div
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        pointerEvents: cardFlipped ? "auto" : "none",
                      }}
                      className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#f8fafc] via-white to-[#eef3f7] border-2 border-white shadow-[0_20px_42px_rgba(80,100,120,0.35)] flex flex-col">
                      {/* MODO 1: Mini-galeria de Cartomantes ocupando quase todo o card */}
                      {service.gallery && currentGalleryItem ? (
                        <div className="relative flex-1 w-full h-full p-1.5 flex flex-col bg-white">
                          <div className="relative flex-1 min-h-0 w-full rounded-xl bg-[#18161a] overflow-hidden flex items-center justify-center">
                            {!galleryErrors[galleryErrorKey] ? (
                              <img
                                src={currentGalleryItem.image}
                                alt={currentGalleryItem.title}
                                onError={() =>
                                  setGalleryErrors((prev) => ({
                                    ...prev,
                                    [galleryErrorKey]: true,
                                  }))
                                }
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openZoom(service.gallery!, currentGalleryIdx);
                                }}
                                className="w-full h-full object-contain cursor-zoom-in"
                                draggable={false}
                              />
                            ) : (
                              <span className="text-[11px] text-white/80 px-3 text-center">
                                Salve {currentGalleryItem.image} em
                                public/assets/
                              </span>
                            )}

                            {/* Selo flutuante superior */}
                            <div className="pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-white/92 backdrop-blur-sm border border-[#dae3ea] shadow-xs whitespace-nowrap">
                              <span className="text-[8px] sm:text-[8.5px] font-bold uppercase tracking-wider text-[#334155]">
                                ✦ {currentGalleryIdx + 1}/
                                {service.gallery.length}
                              </span>
                            </div>

                            {/* Botão ampliar (topo esquerdo) */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openZoom(service.gallery!, currentGalleryIdx);
                              }}
                              title="Ampliar imagem"
                              aria-label="Ampliar imagem"
                              className="absolute top-1.5 left-1.5 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white text-[#334155] border border-[#dae3ea] shadow-xs flex items-center justify-center cursor-pointer">
                              <Maximize2 className="w-3 h-3" />
                            </button>

                            {/* Botão virar (topo direito) */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsFlipped(false);
                              }}
                              title="Virar para a frente"
                              aria-label="Virar carta para a frente"
                              className="absolute top-1.5 right-1.5 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white text-[#334155] border border-[#dae3ea] shadow-xs flex items-center justify-center cursor-pointer">
                              <RotateCw className="w-3 h-3" />
                            </button>

                            {/* Setas laterais da mini-galeria */}
                            {service.gallery.length > 1 && (
                              <>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    stepGallery(
                                      service.id,
                                      service.gallery!.length,
                                      -1
                                    );
                                  }}
                                  aria-label="Foto anterior"
                                  className="absolute left-1 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white text-[#141c2b] shadow-sm flex items-center justify-center cursor-pointer">
                                  <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    stepGallery(
                                      service.id,
                                      service.gallery!.length,
                                      1
                                    );
                                  }}
                                  aria-label="Próxima foto"
                                  className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white text-[#141c2b] shadow-sm flex items-center justify-center cursor-pointer">
                                  <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                                </button>
                              </>
                            )}

                            {/* Barra sobreposta embaixo com Behance e Solicitar na DM */}
                            <div className="absolute bottom-1.5 inset-x-1.5 flex items-center justify-center gap-1">
                              {service.behanceUrl && (
                                <a
                                  href={service.behanceUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="px-2 sm:px-2.5 py-1 rounded-full bg-white/92 hover:bg-white text-[#1e293b] text-[9px] sm:text-[9.5px] font-semibold flex items-center gap-1 shadow-sm transition-colors">
                                  <span>Behance</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              )}

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNavigate("contato");
                                }}
                                className="px-2 sm:px-2.5 py-1 rounded-full bg-[#94a6b7]/95 hover:bg-[#94a6b7] text-white text-[9px] sm:text-[9.5px] font-semibold shadow-sm transition-colors cursor-pointer">
                                Solicitar na DM
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* MODO 2: Ficha "O que está incluso" com rolagem interna em telas pequenas */
                        <div className="flex-1 p-2 sm:p-2.5 flex flex-col min-h-0">
                          <div className="flex-1 min-h-0 rounded-xl border border-[#dae3ea] p-2 sm:p-2.5 flex flex-col justify-between overflow-y-auto overscroll-contain no-scrollbar">
                            <div className="flex items-start justify-between gap-1.5">
                              <div className="min-w-0">
                                <p className="text-[8px] sm:text-[8.5px] font-bold uppercase tracking-widest text-[#94a6b7]">
                                  {service.number} • Serviço MOON
                                </p>
                                <h3 className="text-xs sm:text-sm font-bold text-[#141c2b] leading-tight truncate">
                                  {service.title}
                                </h3>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setIsFlipped(false);
                                }}
                                title="Virar para a frente"
                                aria-label="Virar carta para a frente"
                                className="shrink-0 p-1 rounded-lg bg-[#eef3f7] hover:bg-[#dae3ea] text-[#4b5563] transition-colors cursor-pointer">
                                <RotateCw className="w-3 h-3" />
                              </button>
                            </div>

                            <p className="mt-1 text-[9.5px] sm:text-[10.5px] leading-snug text-[#4b5563]">
                              {service.description}
                            </p>

                            <div className="my-1.5 sm:my-2 rounded-lg bg-[#f4f7fa] border border-[#dae3ea] p-2">
                              <p className="text-[8px] sm:text-[8.5px] font-bold uppercase tracking-wider text-[#94a6b7] mb-1 flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>O que está incluso</span>
                              </p>
                              <ul className="space-y-0.5 sm:space-y-1">
                                {service.includes.map((item) => (
                                  <li
                                    key={item}
                                    className="text-[9px] sm:text-[10px] leading-tight text-[#334155] flex items-start gap-1.5">
                                    <span className="text-[#94a6b7]">✦</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-1.5 pt-0.5">
                              <div className="text-center">
                                <span className="inline-block px-2 py-0.5 rounded-full bg-[#eef3f7] border border-[#dae3ea] text-[8px] sm:text-[8.5px] font-medium text-[#4a607a]">
                                  {service.audience}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNavigate("contato");
                                }}
                                className="w-full py-1.5 px-2 rounded-lg bg-[#94a6b7] hover:brightness-95 text-white text-[10px] sm:text-[10.5px] font-semibold transition-all cursor-pointer shadow-2xs">
                                Solicitar na DM
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* CAMADA 3 (z-20): Arco da FRENTE da linha luminosa horizontal */}
                <AnimatePresence>
                  {isCenter && (
                    <HorizontalLightRing
                      key={`front-${service.id}`}
                      layer="front"
                      intensified={cardFlipped}
                      uid={service.id}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Seta Direita */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Próxima carta"
          className="absolute right-0 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/88 hover:bg-white border border-white/90 hover:border-[#94a6b7] text-[#334155] hover:text-[#111827] shadow-[0_8px_20px_rgba(100,118,135,0.26)] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Card translúcido compacto inferior */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-40 w-full max-w-sm rounded-2xl bg-white/86 backdrop-blur-xl border border-white shadow-[0_12px_32px_rgba(100,118,135,0.24)] px-4 sm:px-5 py-2.5 sm:py-3 text-center">
        <p className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-widest text-[#94a6b7]">
          Serviço {activeIndex + 1} de {total} •{" "}
          {activeService.gallery ? "Portfólio Real" : "MOON Design"}
        </p>

        <h2 className="mt-0.5 text-sm sm:text-base font-bold text-[#141c2b] leading-tight">
          {activeService.title}
        </h2>

        <p className="text-[10.5px] sm:text-[11px] text-[#4b5563] mt-0.5 truncate">
          {isFlipped && activeGalleryItem
            ? `${activeGalleryItem.title} — ${activeGalleryItem.subtitle}`
            : activeService.audience}
        </p>

        {/* Bolinhas de paginação */}
        <div className="mt-1.5 sm:mt-2 flex items-center justify-center gap-1.5">
          {SERVICES.map((service, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => goToIndex(index)}
                aria-label={`Selecionar ${service.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  isSelected
                    ? "w-5 bg-[#94a6b7]"
                    : "w-1.5 bg-[#dae3ea] hover:bg-[#b8cde0]"
                }`}
              />
            );
          })}
        </div>

        {/* Botões pílula */}
        <div className="mt-2 sm:mt-2.5 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 sm:px-3.5 py-1.5 rounded-full bg-white hover:bg-[#f4f7fa] border border-[#d0dce7] text-[#334155] text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer">
            <span>Fechar</span>
            <X className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contato")}
            className="px-3 sm:px-3.5 py-1.5 rounded-full bg-[#94a6b7] hover:brightness-95 text-white text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-xs">
            <span>Solicitar na DM</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <p className="mt-1.5 sm:mt-2 text-[10px] text-slate-400">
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
      </motion.div>

      {/* Lightbox para ler o catálogo de Cartomantes em tamanho grande */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {zoomState && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setZoomState(null)}
                className="fixed inset-0 z-[100] bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6">
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={handleZoomTouchStart}
                  onTouchEnd={handleZoomTouchEnd}
                  className="relative max-w-3xl w-[95vw] max-h-[92dvh] rounded-2xl bg-white p-3 sm:p-5 shadow-2xl border border-[#dae3ea] flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3 px-1">
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-lg font-bold text-[#141c2b] truncate">
                        {zoomState.items[zoomState.index].title}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-[#64748b] truncate">
                        {zoomState.items[zoomState.index].subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomState(null)}
                      aria-label="Fechar prévia"
                      className="p-2 rounded-lg bg-[#eef3f7] hover:bg-[#dae3ea] text-[#374151] cursor-pointer">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="relative flex-1 min-h-0 rounded-xl bg-[#eef3f7] overflow-hidden flex items-center justify-center">
                    <img
                      src={zoomState.items[zoomState.index].image}
                      alt={zoomState.items[zoomState.index].title}
                      className="w-full max-h-[74dvh] object-contain"
                    />

                    {zoomState.items.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => stepZoom(-1)}
                          aria-label="Imagem anterior"
                          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#141c2b] border border-[#dae3ea] shadow-md flex items-center justify-center cursor-pointer">
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepZoom(1)}
                          aria-label="Próxima imagem"
                          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white text-[#141c2b] border border-[#dae3ea] shadow-md flex items-center justify-center cursor-pointer">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  <p className="mt-2 text-center text-xs text-[#64748b]">
                    {zoomState.index + 1} de {zoomState.items.length}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </motion.section>
  );
}

export default ProjetosSection;
