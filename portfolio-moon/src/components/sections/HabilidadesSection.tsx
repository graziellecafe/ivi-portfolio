import { motion } from "framer-motion";
import { Palette, Layout, Share2, Type } from "lucide-react";

const DESIGN_TOOLS = [
  /* {
    name: "Figma",
    short: "Fg",
    badgeBg: "bg-[#1e1e1e] text-white",
    level: 95,
    subtitle: "UI/UX & Protótipos",
  },*/
  {
    name: "Canva",
    short: "Cv",
    badgeBg: "bg-[#7d2ae8] text-white",
    level: 90,
    subtitle: "Social Media & Criativos",
  },
  {
    name: "Adobe Photoshop",
    short: "Ps",
    badgeBg: "bg-[#001e36] text-[#31a8ff]",
    level: 75,
    subtitle: "Edição & Arte Digital",
  },
  /*
  {
    name: "Adobe Illustrator",
    short: "Ai",
    badgeBg: "bg-[#330000] text-[#ff9a00]",
    level: 85,
    subtitle: "Vetores & Identidade",
  },*/
];

const SPECIALTIES = [
  {
    title: "Identidade Visual",
    subtitle: "Branding, Logos & Paletas",
    icon: Palette,
  },
  {
    title: "Banners & Headers",
    subtitle: "Capas & Estética Digital",
    icon: Layout,
  },
  {
    title: "Design para Redes Sociais",
    subtitle: "Comissões & Conteúdo",
    icon: Share2,
  },
  {
    title: "Tipografia & Composição",
    subtitle: "Lettering, Texturas & Harmonia",
    icon: Type,
  },
];

export function HabilidadesSection() {
  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div>
        <h2 className="text-2xl sm:text-[26px] font-bold text-[#141c2b] tracking-tight">
          Habilidades &amp; Ferramentas <span className="inline-block">🎀</span>
        </h2>
        <p className="mt-1 text-sm text-[#4b5563]">
          Minhas competências, técnicas e ferramentas de criação
        </p>
      </div>

      {/* Ferramentas de Design */}
      <div>
        <h3 className="text-base font-bold text-[#111827] mb-3">
          Ferramentas de Design
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {DESIGN_TOOLS.map((tool, index) => (
            <motion.div
              key={tool.name}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#94a6b7] p-4 transition-colors flex flex-col justify-between">
              <div>
                <div
                  className={`w-9 h-9 rounded-lg ${tool.badgeBg} font-bold text-xs flex items-center justify-center shadow-2xs`}>
                  {tool.short}
                </div>

                <h4 className="mt-3 text-sm font-bold text-[#111827]">
                  {tool.name}
                </h4>
              </div>

              <div className="mt-3">
                {/* Barra de progresso animada */}
                <div className="w-full h-2 rounded-full bg-[#dae3ea] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${tool.level}%` }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-[#94a6b7]"
                  />
                </div>

                <p className="mt-2 text-[11.5px] text-[#4b5563]">
                  <strong className="text-[#111827]">{tool.level}%</strong> •{" "}
                  {tool.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Especialidades */}
      <div>
        <h3 className="text-base font-bold text-[#111827] mb-3">
          Especialidades
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SPECIALTIES.map((spec) => {
            const Icon = spec.icon;

            return (
              <motion.div
                key={spec.title}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="rounded-xl bg-[#eef3f7]/70 border border-[#d8e1ea] hover:border-[#94a6b7] p-4 transition-colors flex flex-col items-start">
                <div className="w-10 h-10 rounded-xl bg-white border border-[#dae3ea] flex items-center justify-center text-[#94a6b7] shadow-2xs mb-3">
                  <Icon className="w-5 h-5" />
                </div>

                <h4 className="text-sm font-bold text-[#111827]">
                  {spec.title}
                </h4>
                <p className="mt-1 text-xs text-[#4b5563] leading-relaxed">
                  {spec.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HabilidadesSection;
