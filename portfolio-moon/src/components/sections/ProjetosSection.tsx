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
  cardImageFallbacks?: string[];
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
    cardImage: "/assets/carta-identidade.png",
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
    id: "posts",
    number: "02",
    title: "Designs Posts",
    shortLabel: "Posts",
    cardImage: "/assets/carta-posts.png",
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
    id: "pack-perfil",
    number: "03",
    title: "Pack Perfil",
    shortLabel: "Pack Perfil",
    cardImage: "/assets/carta-pack-perfil.png",
    description:
      "Pacote completo para deixar seu perfil organizado, harmônico e atraente desde o primeiro olhar.",
    audience: "Perfil • Destaques • Estética",
    includes: [
      "Arte ou moldura para foto de perfil",
      "Capas personalizadas de destaques",
      "Banner ou capa de apresentação",
      "Harmonia visual completa do perfil",
    ],
  },
  {
    id: "plano-mensal",
    number: "04",
    title: "Plano Mensal",
    shortLabel: "Plano Mensal",
    cardImage: "/assets/carta-plano-mensal.png",
    description:
      "Acompanhamento contínuo de design todo mês para manter suas redes sempre ativas e encantadoras.",
    audience: "Constância • Feed • Stories",
    includes: [
      "Pacote mensal de artes para feed",
      "Stories e avisos recorrentes",
      "Padronização estética contínua",
      "Prioridade na agenda do mês",
    ],
  },
  {
    id: "pacote-mistico",
    number: "05",
    title: "Pacote Místico",
    shortLabel: "Pacote Místico",
    cardImage: "/assets/carta-pacote-mistico.png",
    cardImageFallbacks: [
      "/assets/carta-pacote-mistico.jpg",
      "/assets/carta-pacote-mistico.jpeg",
    ],
    description:
      "Catálogos temáticos, perfil e banners sob medida para a energia do seu baralho ou oráculo.",
    audience: "Catálogos • Perfil • Banners",
    includes: [
      "Catálogos de métodos e valores",
      "Identidade para foto de perfil",
      "Banners de agenda e avisos",
      "Artes alinhadas à energia do oráculo",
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
    number: "06",
    title: "Flyers",
    shortLabel: "Flyers",
    cardImage: "/assets/carta-flyers.png",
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
    id: "cartao-visita",
    number: "07",
    title: "Cartão Visita",
    shortLabel: "Cartão Visita",
    cardImage: "/assets/carta-visita.png",
    description:
      "Apresentação elegante da sua marca para entregar em mãos ou compartilhar digitalmente.",
    audience: "Impresso • Digital • QR Code",
    includes: [
      "Arte frente e verso personalizada",
      "Contatos e redes bem organizados",
      "Opção com QR Code interativo",
      "Arquivo pronto para gráfica e digital",
    ],
  },
  {
    id: "fidelidade",
    number: "08",
    title: "Cartão Fidelidade",
    shortLabel: "Fidelidade",
    cardImage: "/assets/carta-fidelidade.png",
    description:
      "Um mimo visual para encantar clientes recorrentes e deixar cada pedido ainda mais especial.",
    audience: "Papelaria • Lojas • Atendimento",
    includes: [
      "Arte frente e verso personalizada",
      "Versão digital ou para impressão",
      "Campos delicados de marcação",
      "Harmonia com a identidade da marca",
    ],
    gallery: [
      {
        image: "/assets/fidelidade-01.jpg",
        title: "Cartão Fidelidade",
        subtitle: "Arte personalizada • MOON Design",
      },
    ],
  },
  {
    id: "thankyou",
    number: "09",
    title: "Thank You Card",
    shortLabel: "Thank You",
    cardImage: "/assets/carta-thankyou.png",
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

const DEFAULT_ACTIVE_INDEX = 4; // Pacote Místico no centro (4 cartas de cada lado)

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
  const dir = Math.sign(offset);
  const dist = Math.abs(offset);

  const step1 = isCompactMobile
    ? Math.min(110, Math.max(72, stageWidth * 0.26))
    : Math.min(215, Math.max(110, stageWidth * 0.19));
  const step2 = isCompactMobile
    ? Math.min(150, Math.max(98, stageWidth * 0.35))
    : Math.min(315, Math.max(155, stageWidth * 0.28));
  const step3 = isCompactMobile
    ? Math.min(180, Math.max(116, stageWidth * 0.42))
    : Math.min(395, Math.max(190, stageWidth * 0.35));
  const step4 = isCompactMobile
    ? Math.min(202, Math.max(128, stageWidth * 0.47))
    : Math.min(460, Math.max(220, stageWidth * 0.41));

  switch (dist) {
    case 0:
      return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
    case 1:
      return {
        x: dir * step1,
        y: 10,
        scale: isCompactMobile ? 0.84 : 0.86,
        rotate: dir * 5.5,
        opacity: isCompactMobile ? 0.88 : 0.96,
        zIndex: 22,
      };
    case 2:
      return {
        x: dir * step2,
        y: 20,
        scale: isCompactMobile ? 0.73 : 0.78,
        rotate: dir * 10.5,
        opacity: isCompactMobile ? 0.48 : 0.88,
        zIndex: 16,
      };
    case 3:
      return {
        x: dir * step3,
        y: 30,
        scale: isCompactMobile ? 0.63 : 0.7,
        rotate: dir * 15,
        opacity: isCompactMobile ? 0.22 : 0.78,
        zIndex: 12,
      };
    default:
      return {
        x: dir * step4,
        y: 40,
        scale: isCompactMobile ? 0.55 : 0.63,
        rotate: dir * 19.5,
        opacity: isCompactMobile ? 0.08 : 0.66,
        zIndex: 8,
      };
  }
}

/** Linha luminosa horizontal na altura do cisne (acima da plaquinha) e por trás quando a carta vira */
function HorizontalLightRing({
  layer,
  intensified,
  behindCard,
  uid,
}: {
  layer: "back" | "front";
  intensified: boolean;
  behindCard: boolean;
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
      className={`pointer-events-none absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 w-[144%] sm:w-[168%] h-[58%] overflow-visible ${
        isBack || behindCard ? "z-0" : "z-20"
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
  // Slide do verso: 0 = ficha de descrição; 1..N = fotos de exemplo (service.gallery[slide - 1])
  const [backSlideByService, setBackSlideByService] = useState<
    Record<string, number>
  >({});
  const [frontFallbackIndex, setFrontFallbackIndex] = useState<
    Record<string, number>
  >({});
  const [galleryErrors, setGalleryErrors] = useState<Record<string, boolean>>(
    {}
  );
  const [zoomState, setZoomState] = useState<{
    items: GalleryItem[];
    index: number;
  } | null>(null);

  const total = SERVICES.length;
  const activeService = SERVICES[activeIndex];
  const activeBackSlideIdx = backSlideByService[activeService.id] ?? 0;
  const activeGalleryItem =
    activeBackSlideIdx > 0
      ? activeService.gallery?.[activeBackSlideIdx - 1]
      : undefined;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => setStageWidth(el.clientWidth);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const resetBackSlide = (serviceId: string) => {
    setBackSlideByService((prev) =>
      prev[serviceId] ? { ...prev, [serviceId]: 0 } : prev
    );
  };

  const goToIndex = (index: number) => {
    const nextIndex = (index + total) % total;
    resetBackSlide(SERVICES[nextIndex].id);
    setActiveIndex(nextIndex);
    setIsFlipped(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => {
      const nextIndex = (prev - 1 + total) % total;
      resetBackSlide(SERVICES[nextIndex].id);
      return nextIndex;
    });
    setIsFlipped(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => {
      const nextIndex = (prev + 1) % total;
      resetBackSlide(SERVICES[nextIndex].id);
      return nextIndex;
    });
    setIsFlipped(false);
  };

  const getBackSlideIndex = (serviceId: string) =>
    backSlideByService[serviceId] ?? 0;

  const stepBackSlide = (
    serviceId: string,
    totalSlides: number,
    delta: number
  ) => {
    setBackSlideByService((prev) => {
      const current = prev[serviceId] ?? 0;
      return {
        ...prev,
        [serviceId]: (current + delta + totalSlides) % totalSlides,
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

  // Suporte a gesto de deslizar no celular (swipe) nas cartas e nos slides do verso (descrição + exemplos)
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
        activeService.gallery.length > 0
      ) {
        stepBackSlide(
          activeService.id,
          activeService.gallery.length + 1,
          delta
        );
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
      role="region"
      aria-roledescription="carrossel"
      aria-label="Serviços Fornecidos"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      className="fixed inset-0 z-30 pt-8 sm:pt-9 pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-[80px] px-3 sm:px-4 flex flex-col items-center justify-between gap-2 bg-[#dae3ea]/14 backdrop-blur-[2.5px] select-none overflow-hidden">
      {/* Anúncio acessível para leitores de tela ao trocar ou virar a carta */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        Serviço {activeIndex + 1} de {total}: {activeService.title}.{" "}
        {isFlipped
          ? activeGalleryItem
            ? `Exemplo de portfólio: ${activeGalleryItem.title}.`
            : "Descrição do serviço aberta."
          : "Toque para virar e ver detalhes."}
      </div>

      {/* Palco com as 9 cartas flutuando sobre o Mac e as pastas */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative flex-1 min-h-0 w-full max-w-6xl flex items-center justify-center touch-pan-y">
        {/* Seta Esquerda (44px no mobile para toque confortável) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Carta anterior"
          className="absolute left-0 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white active:scale-95 border border-white/90 hover:border-[#94a6b7] text-[#334155] hover:text-[#111827] shadow-[0_8px_20px_rgba(100,118,135,0.26)] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a] focus-visible:ring-offset-2">
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Cartas na proporção exata 3:5 sem distorção em Androids estreitos e tamanho grande no desktop */}
        <div className="relative h-[min(58dvh,520px,calc(100%-34px),126.6vw)] min-h-[240px] sm:h-[clamp(310px,58dvh,520px)] sm:max-h-[calc(100%-34px)] aspect-[3/5] mt-5 sm:mt-4">
          {SERVICES.map((service, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const isCenter = offset === 0;
            const fan = getFanStyle(offset, stageWidth);
            const hasGallery = Boolean(
              service.gallery && service.gallery.length > 0
            );
            const totalBackSlides = hasGallery
              ? 1 + service.gallery!.length
              : 1;
            const currentBackSlideIdx = getBackSlideIndex(service.id);
            const isShowingPhoto = hasGallery && currentBackSlideIdx > 0;
            const currentGalleryIdx = isShowingPhoto
              ? currentBackSlideIdx - 1
              : 0;
            const currentGalleryItem = isShowingPhoto
              ? service.gallery![currentGalleryIdx]
              : undefined;
            const galleryErrorKey = `${service.id}-${currentGalleryIdx}`;
            const cardFlipped = isCenter && isFlipped;

            const frontSources = [
              service.cardImage,
              ...(service.cardImageFallbacks ?? []),
            ];
            const currentFrontIndex = frontFallbackIndex[service.id] ?? 0;
            const currentFrontSrc = frontSources[currentFrontIndex];
            const hasFrontError = currentFrontIndex >= frontSources.length;

            const handleActivateCard = () => {
              if (isCenter) {
                setIsFlipped((prev) => {
                  const next = !prev;
                  if (!next) resetBackSlide(service.id);
                  return next;
                });
              } else {
                goToIndex(index);
              }
            };

            return (
              <motion.div
                key={service.id}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-pressed={isCenter ? cardFlipped : undefined}
                aria-label={
                  isCenter
                    ? `${service.title} — ${
                        cardFlipped
                          ? "virar para a frente da carta"
                          : "virar carta para ver detalhes"
                      }`
                    : `Selecionar ${service.title}`
                }
                initial={false}
                animate={{
                  x: fan.x,
                  y: cardFlipped ? -2 : fan.y,
                  scale: cardFlipped ? 1.03 : fan.scale,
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
                  handleActivateCard();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    handleActivateCard();
                  }
                }}
                className="group absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a] focus-visible:ring-offset-4">
                {/* Selo "TOQUE PARA VIRAR" acima da carta central */}
                {isCenter && !cardFlipped && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-40 px-2.5 sm:px-3 py-0.5 rounded-full bg-white/95 border border-[#b8cde0] shadow-[0_4px_14px_rgba(100,118,135,0.26)] flex items-center gap-1 whitespace-nowrap">
                    <Sparkles className="w-3 h-3 text-[#94a6b7]" />
                    <span className="text-[10px] font-bold tracking-wider uppercase text-[#4a607a]">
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
                      behindCard={cardFlipped}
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
                      aria-hidden={cardFlipped}
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        pointerEvents: cardFlipped ? "none" : "auto",
                      }}
                      className={`absolute inset-0 rounded-2xl overflow-hidden bg-[#dae3ea] border-2 shadow-[0_18px_36px_rgba(80,100,120,0.3)] ${
                        isCenter ? "border-white" : "border-white/85"
                      }`}>
                      {!hasFrontError ? (
                        <img
                          src={currentFrontSrc}
                          alt={service.title}
                          onError={() =>
                            setFrontFallbackIndex((prev) => ({
                              ...prev,
                              [service.id]: (prev[service.id] ?? 0) + 1,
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
                      aria-hidden={!cardFlipped}
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        pointerEvents: cardFlipped ? "auto" : "none",
                      }}
                      className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#f8fafc] via-white to-[#eef3f7] border-2 border-white shadow-[0_20px_42px_rgba(80,100,120,0.35)] flex flex-col">
                      {/* SLIDE 1..N: Fotos de exemplo do portfólio (Pacote Místico e Cartão Fidelidade) */}
                      {isShowingPhoto && currentGalleryItem ? (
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
                              <span className="text-xs text-white/80 px-3 text-center">
                                Salve {currentGalleryItem.image} em
                                public/assets/
                              </span>
                            )}

                            {/* Selo flutuante superior indicando slide atual (ex: 2/4) */}
                            <div className="pointer-events-none absolute top-2 sm:top-1.5 left-1/2 -translate-x-1/2 px-2.5 sm:px-2 py-0.5 rounded-full bg-white/92 backdrop-blur-sm border border-[#dae3ea] shadow-xs whitespace-nowrap">
                              <span className="text-[9.5px] sm:text-[8.5px] font-bold uppercase tracking-wider text-[#334155]">
                                ✦ {currentBackSlideIdx + 1}/{totalBackSlides}
                              </span>
                            </div>

                            {/* Botão ampliar (topo esquerdo — maior no mobile) */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openZoom(service.gallery!, currentGalleryIdx);
                              }}
                              title="Ampliar imagem"
                              aria-label="Ampliar imagem"
                              className="absolute top-1.5 left-1.5 w-9 h-9 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white active:scale-95 text-[#334155] border border-[#dae3ea] shadow-xs flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                              <Maximize2 className="w-4 h-4 sm:w-3 sm:h-3" />
                            </button>

                            {/* Botão virar (topo direito — maior no mobile) */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                resetBackSlide(service.id);
                                setIsFlipped(false);
                              }}
                              title="Virar para a frente"
                              aria-label="Virar carta para a frente"
                              className="absolute top-1.5 right-1.5 w-9 h-9 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white active:scale-95 text-[#334155] border border-[#dae3ea] shadow-xs flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                              <RotateCw className="w-4 h-4 sm:w-3 sm:h-3" />
                            </button>

                            {/* Setas laterais para navegar entre a descrição e todas as fotos de exemplo */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                stepBackSlide(service.id, totalBackSlides, -1);
                              }}
                              title={
                                currentBackSlideIdx === 1
                                  ? "Voltar para a descrição"
                                  : "Foto anterior"
                              }
                              aria-label={
                                currentBackSlideIdx === 1
                                  ? "Voltar para a descrição"
                                  : "Foto anterior"
                              }
                              className="absolute left-1.5 sm:left-1 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white active:scale-95 text-[#141c2b] shadow-sm flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                              <ChevronLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                stepBackSlide(service.id, totalBackSlides, 1);
                              }}
                              title={
                                currentBackSlideIdx === totalBackSlides - 1
                                  ? "Voltar para a descrição"
                                  : "Próxima foto"
                              }
                              aria-label={
                                currentBackSlideIdx === totalBackSlides - 1
                                  ? "Voltar para a descrição"
                                  : "Próxima foto"
                              }
                              className="absolute right-1.5 sm:right-1 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-6 sm:h-6 rounded-full bg-white/92 hover:bg-white active:scale-95 text-[#141c2b] shadow-sm flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                              <ChevronRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                            </button>

                            {/* Barra sobreposta embaixo com Behance (se houver) e Solicitar na DM */}
                            <div className="absolute bottom-1.5 inset-x-1.5 flex items-center justify-center gap-1.5 sm:gap-1">
                              {service.behanceUrl && (
                                <a
                                  href={service.behanceUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="min-h-[34px] sm:min-h-0 px-2.5 py-1.5 sm:py-1 rounded-full bg-white/92 hover:bg-white text-[#1e293b] text-[10.5px] sm:text-[9.5px] font-semibold flex items-center gap-1 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                                  <span>Behance</span>
                                  <ExternalLink className="w-3 h-3 sm:w-2.5 sm:h-2.5" />
                                </a>
                              )}

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNavigate("contato");
                                }}
                                className="min-h-[34px] sm:min-h-0 px-2.5 py-1.5 sm:py-1 rounded-full bg-[#94a6b7]/95 hover:bg-[#94a6b7] text-white text-[10.5px] sm:text-[9.5px] font-semibold flex items-center gap-1 shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                <span>Solicitar na DM</span>
                                <span aria-hidden="true">💌</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* SLIDE 0 (sempre o primeiro ao virar): Ficha de descrição + "O que está incluso" */
                        <div className="flex-1 p-2 sm:p-2.5 flex flex-col min-h-0">
                          <div className="flex-1 min-h-0 rounded-xl border border-[#dae3ea] p-2.5 sm:p-3 flex flex-col justify-between overflow-y-auto overscroll-contain no-scrollbar">
                            <div className="flex items-start justify-between gap-1.5">
                              <div className="min-w-0">
                                <p className="text-[9.5px] sm:text-[9px] font-bold uppercase tracking-widest text-[#94a6b7]">
                                  {service.number} • Serviço MOON
                                  {hasGallery ? ` • 1/${totalBackSlides}` : ""}
                                </p>
                                <h3 className="text-sm sm:text-[15px] font-bold text-[#141c2b] leading-tight truncate">
                                  {service.title}
                                </h3>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  resetBackSlide(service.id);
                                  setIsFlipped(false);
                                }}
                                title="Virar para a frente"
                                aria-label="Virar carta para a frente"
                                className="shrink-0 w-8 h-8 sm:w-auto sm:h-auto sm:p-1 rounded-lg bg-[#eef3f7] hover:bg-[#dae3ea] active:scale-95 text-[#4b5563] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                                <RotateCw className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                              </button>
                            </div>

                            <p className="mt-1.5 text-[11px] leading-snug text-[#4b5563]">
                              {service.description}
                            </p>

                            <div className="my-2 rounded-lg bg-[#f4f7fa] border border-[#dae3ea] p-2.5">
                              <p className="text-[9.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#94a6b7] mb-1.5 flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>O que está incluso</span>
                              </p>
                              <ul className="space-y-1">
                                {service.includes.map((item) => (
                                  <li
                                    key={item}
                                    className="text-[11px] sm:text-[10.5px] leading-snug text-[#334155] flex items-start gap-1.5">
                                    <span
                                      aria-hidden="true"
                                      className="text-[#94a6b7]">
                                      ✦
                                    </span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-1.5 pt-0.5">
                              <div className="text-center">
                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#eef3f7] border border-[#dae3ea] text-[10px] sm:text-[9px] font-medium text-[#4a607a]">
                                  {service.audience}
                                </span>
                              </div>

                              {/* Botão para avançar para as fotos de exemplo (Pacote Místico e Cartão Fidelidade) */}
                              {hasGallery && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    stepBackSlide(
                                      service.id,
                                      totalBackSlides,
                                      1
                                    );
                                  }}
                                  className="w-full min-h-[36px] sm:min-h-0 py-1.5 px-2.5 rounded-lg bg-[#eef3f7] hover:bg-[#dae3ea] active:scale-[0.98] border border-[#cbd8e4] text-[#334155] text-xs sm:text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                                  <span>
                                    {service.gallery!.length > 1
                                      ? `Ver exemplos (${service.gallery!.length})`
                                      : "Ver exemplo"}
                                  </span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNavigate("contato");
                                }}
                                className="w-full min-h-[38px] sm:min-h-0 py-2 px-2.5 rounded-lg bg-[#94a6b7] hover:brightness-95 active:scale-[0.98] text-white text-xs sm:text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                                <span>Solicitar na DM</span>
                                <span aria-hidden="true">💌</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* CAMADA 3: Arco da FRENTE (passa para trás quando a carta está virada) */}
                <AnimatePresence>
                  {isCenter && (
                    <HorizontalLightRing
                      key={`front-${service.id}`}
                      layer="front"
                      intensified={cardFlipped}
                      behindCard={cardFlipped}
                      uid={service.id}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Seta Direita (44px no mobile para toque confortável) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Próxima carta"
          className="absolute right-0 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white active:scale-95 border border-white/90 hover:border-[#94a6b7] text-[#334155] hover:text-[#111827] shadow-[0_8px_20px_rgba(100,118,135,0.26)] flex items-center justify-center transition-all cursor-pointer backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a] focus-visible:ring-offset-2">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Modal translúcido completo inferior */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-40 shrink-0 w-full max-w-sm rounded-2xl bg-white/88 backdrop-blur-xl border border-white shadow-[0_12px_32px_rgba(100,118,135,0.24)] px-4 sm:px-5 py-2.5 text-center">
        <p className="text-[10px] sm:text-[9.5px] font-bold uppercase tracking-widest text-[#94a6b7]">
          Serviço {activeIndex + 1} de {total} •{" "}
          {activeService.gallery ? "Portfólio Real" : "MOON Design"}
        </p>

        <h2 className="mt-0.5 text-[15px] sm:text-base font-bold text-[#141c2b] leading-tight">
          {activeService.title}
        </h2>

        <p className="text-xs sm:text-[11px] text-[#4b5563] mt-0.5 truncate">
          {isFlipped && activeGalleryItem
            ? `${activeGalleryItem.title} — ${activeGalleryItem.subtitle}`
            : activeService.audience}
        </p>

        {/* Bolinhas de paginação com área de toque ampliada no mobile sem mudar o visual */}
        <div
          role="tablist"
          aria-label="Selecionar serviço"
          className="mt-0.5 sm:mt-1.5 flex items-center justify-center gap-0 sm:gap-1.5">
          {SERVICES.map((service, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Selecionar ${service.title}`}
                onClick={() => goToIndex(index)}
                className="h-8 min-w-[28px] sm:h-auto sm:min-w-0 sm:py-1 flex items-center justify-center cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    isSelected
                      ? "w-5 bg-[#94a6b7]"
                      : "w-1.5 bg-[#dae3ea] hover:bg-[#b8cde0]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Botões pílula com altura confortável para toque no celular */}
        <div className="mt-1 sm:mt-2 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[38px] sm:min-h-0 px-4 sm:px-3.5 py-2 sm:py-1.5 rounded-full bg-white hover:bg-[#f4f7fa] active:scale-95 border border-[#d0dce7] text-[#334155] text-xs sm:text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
            <X className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
            <span>Fechar</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("contato")}
            className="min-h-[38px] sm:min-h-0 px-4 sm:px-3.5 py-2 sm:py-1.5 rounded-full bg-[#94a6b7] hover:brightness-95 active:scale-95 text-white text-xs sm:text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
            <span>Solicitar na DM</span>
            <span aria-hidden="true" className="text-xs leading-none">
              💌
            </span>
          </button>
        </div>

        <p className="mt-1.5 text-[10.5px] sm:text-[10px] text-slate-500 sm:text-slate-400">
          desenvolvido por{" "}
          <a
            href="https://oi-eu-sou-a-cafe.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#7f94a8] sm:text-[#94a6b7] hover:text-slate-700 underline underline-offset-2 transition-colors">
            @graziellecafe
          </a>{" "}
          ☕
        </p>
      </motion.div>

      {/* Lightbox acessível para ver as artes do portfólio em tamanho grande */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {zoomState && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`Prévia ampliada: ${zoomState.items[zoomState.index].title}`}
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
                      <p className="text-xs text-[#64748b] truncate">
                        {zoomState.items[zoomState.index].subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setZoomState(null)}
                      aria-label="Fechar prévia"
                      className="w-11 h-11 sm:w-auto sm:h-auto sm:p-2 rounded-lg bg-[#eef3f7] hover:bg-[#dae3ea] active:scale-95 text-[#374151] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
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
                          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white active:scale-95 text-[#141c2b] border border-[#dae3ea] shadow-md flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepZoom(1)}
                          aria-label="Próxima imagem"
                          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-white/95 hover:bg-white active:scale-95 text-[#141c2b] border border-[#dae3ea] shadow-md flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4a607a]">
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {zoomState.items.length > 1 && (
                    <p className="mt-2 text-center text-xs text-[#64748b]">
                      {zoomState.index + 1} de {zoomState.items.length}
                    </p>
                  )}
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
