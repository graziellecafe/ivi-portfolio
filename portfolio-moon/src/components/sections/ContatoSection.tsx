import { useState } from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaTwitter } from "react-icons/fa";
import { ExternalLink, Copy, Check, Sparkles } from "lucide-react";

const SOCIAL_LINKS = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@pjmdiorxzdesigns",
    description: "Portfólio visual, novidades e atendimento direto pela DM.",
    href: "https://www.instagram.com/pjmdiordesigns?avpt=MWdsajF6cXk5M2s0bw==",
    buttonText: "Abrir Instagram",
    icon: (
      <div
        className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform"
        style={{
          background:
            "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        }}>
        <FaInstagram className="w-6 h-6 sm:w-7 sm:h-7" />
      </div>
    ),
  },
  {
    id: "twitter",
    name: "Twitter",
    handle: "@pjmdiorxz",
    description: "Acompanhe postagens diárias, avisos e mande uma DM.",
    href: "https://x.com/pjmdiorxz",
    buttonText: "Abrir Twitter",
    icon: (
      <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-[#1DA1F2] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
        <FaTwitter className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
    ),
  },
];

export function ContatoSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, handle: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(handle);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = handle;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Cabeçalho centralizado */}
      <div className="text-center max-w-md mx-auto">
        <h2 className="text-xl sm:text-[26px] font-bold text-[#141c2b] tracking-tight">
          Vamos conversar? <span className="inline-block">💌</span>
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4b5563]">
          Me chame na DM pelo Instagram ou Twitter para tirar dúvidas, conversar
          sobre ideias ou solicitar um projeto!
        </p>
      </div>

      {/* 2 Cards principais lado a lado no PC e empilhados no celular */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 max-w-2xl mx-auto">
        {SOCIAL_LINKS.map((social) => {
          const isCopied = copiedId === social.id;

          return (
            <motion.div
              key={social.id}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="group relative overflow-hidden rounded-2xl bg-[#f8fafc] border border-[#dce5ee] hover:border-[#94a6b7] p-4 sm:p-5 shadow-xs hover:shadow-[0_12px_28px_rgba(148,166,183,0.22)] transition-all flex flex-col justify-between">
              <div>
                {/* Logo colorida original + Nome */}
                <div className="flex items-center gap-3 sm:gap-3.5">
                  {social.icon}

                  <div className="min-w-0">
                    <h3 className="text-[15px] sm:text-base font-bold text-[#111827]">
                      {social.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#94a6b7] truncate">
                      {social.handle}
                    </p>
                  </div>
                </div>

                {/* Descrição */}
                <p className="mt-3 sm:mt-3.5 text-xs leading-relaxed text-[#4b5563]">
                  {social.description}
                </p>
              </div>

              {/* Ações: Abrir rede + Copiar @ */}
              <div className="mt-4 sm:mt-5 flex items-center gap-2">
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 min-h-[42px] py-2.5 px-3 rounded-xl bg-[#94a6b7] hover:brightness-95 active:scale-[0.98] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-2xs">
                  <span>{social.buttonText}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(social.id, social.handle)}
                  title="Copiar usuário"
                  aria-label={`Copiar usuário ${social.handle}`}
                  className={`min-h-[42px] px-3 rounded-xl bg-white border transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.96] ${
                    isCopied
                      ? "border-emerald-300 text-emerald-600 bg-emerald-50/70"
                      : "border-[#d8e1ea] text-[#4b5563] hover:text-[#111827] hover:border-[#94a6b7]"
                  }`}>
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" />
                      <span className="text-[11px] font-semibold">Copiado</span>
                    </>
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Aviso delicado de atendimento */}
      <div className="flex justify-center">
        <div className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-2xl sm:rounded-full bg-[#eef3f7] border border-[#dae3ea] text-[11.5px] sm:text-xs font-medium text-[#4b5563] text-center">
          <Sparkles className="w-3.5 h-3.5 text-[#94a6b7] shrink-0" />
          <span>Atendimento direto por DM no Instagram e Twitter</span>
        </div>
      </div>
    </div>
  );
}

export default ContatoSection;
