import { motion } from "framer-motion";
import { Crown, ArrowRight, Check } from "lucide-react";
import type { SectionId } from "../../types";

interface ComissoesSectionProps {
  onNavigate: (section: SectionId) => void;
}

const PACKAGES = [
  {
    id: "banners",
    title: "Banners & Headers",
    icon: "🎀",
    deliverables: [
      "Banners para Twitter/X & Twitch",
      "Headers personalizados",
      "Capas para Portfólio",
      "Alta resolução (PNG/PSD)",
      "1 rodada de ajustes",
    ],
  },
  {
    id: "identidade",
    title: "Identidade Visual",
    icon: "🦢",
    deliverables: [
      "Logotipo principal & secundário",
      "Paleta de cores & Tipografia",
      "Elementos gráficos exclusivos",
      "Guia básico de aplicação",
      "3 rodadas de ajustes",
    ],
  },
  {
    id: "completo",
    title: "Pacote Completo MOON",
    icon: "crown",
    deliverables: [
      "Logo + Identidade Visual",
      "Kit completo de redes sociais",
      "Banners, ícones & headers",
      "Elementos ilustrados exclusivos",
      "Suporte & entrega prioritária",
    ],
  },
];

const STEPS = [
  {
    number: "1. Briefing",
    description: "Definição de ideias e referências",
  },
  {
    number: "2. Rascunho",
    description: "Criação e aprovação de rascunhos",
  },
  {
    number: "3. Entrega Final",
    description: "Finalização e entrega de arquivos",
  },
];

export function ComissoesSection({ onNavigate }: ComissoesSectionProps) {
  return (
    <div className="space-y-5">
      {/* Cabeçalho com selo Vagas Abertas */}
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl sm:text-[26px] font-bold text-[#141c2b] tracking-tight">
            Comissões Abertas <span className="text-[#94a6b7]">★</span>
          </h2>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef3f7] border border-[#dae3ea] text-xs font-semibold text-[#374151]">
            <span className="w-2 h-2 rounded-full bg-[#94a6b7]" />
            Vagas Abertas
          </span>
        </div>

        <p className="mt-1 text-sm text-[#4b5563]">
          Ilustração, design gráfico e identidades visuais sob medida para
          criadores e marcas.
        </p>
      </div>

      {/* 3 Cards de Pacotes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PACKAGES.map((pkg) => (
          <motion.div
            key={pkg.id}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
            className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#94a6b7] p-4 shadow-2xs hover:shadow-[0_10px_24px_rgba(148,166,183,0.22)] transition-all flex flex-col justify-between">
            <div>
              {/* Ícone delicado */}
              <div className="w-10 h-10 rounded-xl bg-[#eef3f7] border border-[#dae3ea] flex items-center justify-center text-lg text-[#94a6b7] mb-3">
                {pkg.icon === "crown" ? (
                  <Crown className="w-5 h-5 text-[#94a6b7]" />
                ) : (
                  <span>{pkg.icon}</span>
                )}
              </div>

              <h3 className="text-[15px] font-bold text-[#111827]">
                {pkg.title}
              </h3>

              <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-[#94a6b7]">
                O que está incluso:
              </p>

              <ul className="mt-2 space-y-1.5">
                {pkg.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs text-[#374151] leading-snug">
                    <Check className="w-3.5 h-3.5 text-[#94a6b7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onNavigate("contato")}
              className="mt-5 w-full py-2 rounded-lg bg-[#94a6b7] hover:brightness-95 text-white text-xs font-semibold transition-all cursor-pointer shadow-2xs">
              Solicitar Orçamento
            </button>
          </motion.div>
        ))}
      </div>

      {/* Passo a passo: Como funciona */}
      <div className="rounded-xl bg-[#eef3f7]/75 border border-[#dae3ea] p-4">
        <h3 className="text-sm font-bold text-[#111827] mb-3">
          Como funciona:
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          {STEPS.map((step, index) => (
            <div key={step.number} className="flex items-center gap-3">
              <div className="flex-1">
                <p className="text-xs font-bold text-[#111827]">
                  {step.number}
                </p>
                <p className="text-[11.5px] text-[#4b5563] mt-0.5">
                  {step.description}
                </p>
              </div>

              {index < STEPS.length - 1 && (
                <ArrowRight className="hidden sm:block w-4 h-4 text-[#94a6b7] shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ComissoesSection;
