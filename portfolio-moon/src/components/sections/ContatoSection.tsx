import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaBehance } from "react-icons/fa";
import { Mail, Send, CheckCircle2 } from "lucide-react";

const QUICK_CONTACTS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+55 (11) 98765-4321",
    subtitle: "Chamar no WhatsApp",
    href: "https://wa.me/5511987654321",
    icon: FaWhatsapp,
  },
  {
    id: "instagram",
    label: "Instagram",
    value: "@ivi.moon.design",
    subtitle: "Acompanhar novidades",
    href: "https://instagram.com/",
    icon: FaInstagram,
  },
  {
    id: "email",
    label: "E-mail",
    value: "contato@moondesign.com",
    subtitle: "Enviar e-mail direto",
    href: "mailto:contato@moondesign.com",
    icon: Mail,
  },
  {
    id: "behance",
    label: "Behance & Portfólio",
    value: "behance.net/ivimoon",
    subtitle: "Ver projetos completos",
    href: "https://behance.net/",
    icon: FaBehance,
  },
];

export function ContatoSection() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !email.trim() || !mensagem.trim()) return;

    setEnviado(true);
    setNome("");
    setEmail("");
    setMensagem("");

    setTimeout(() => setEnviado(false), 4000);
  };

  return (
    <div className="space-y-5">
      {/* Cabeçalho */}
      <div>
        <h2 className="text-2xl sm:text-[26px] font-bold text-[#141c2b] tracking-tight">
          Vamos conversar? <span className="inline-block">💌</span>
        </h2>
        <p className="mt-1 text-sm text-[#4b5563]">
          Estou aberta a novas comissões, parcerias e projetos criativos! Vamos
          criar algo incrível juntos?
        </p>
      </div>

      {/* Conteúdo em 2 colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Coluna Esquerda: Contatos Rápidos */}
        <div className="space-y-3">
          <h3 className="text-base font-bold text-[#111827]">
            Contatos Rápidos
          </h3>

          <div className="space-y-2.5">
            {QUICK_CONTACTS.map((contact) => {
              const Icon = contact.icon;

              return (
                <motion.a
                  key={contact.id}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 24 }}
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] hover:border-[#94a6b7] hover:bg-[#eef3f7]/60 transition-colors">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-[#eef3f7] border border-[#dae3ea] flex items-center justify-center text-[#94a6b7]">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[#111827]">
                      {contact.label}
                    </h4>
                    <p className="text-xs text-[#4b5563] truncate">
                      {contact.value}
                    </p>
                    <span className="text-[11px] text-[#94a6b7] font-medium">
                      {contact.subtitle}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Coluna Direita: Formulário de Mensagem */}
        <div className="rounded-2xl bg-[#f8fafc] border border-[#e2e8f0] p-5">
          <h3 className="text-base font-bold text-[#111827] mb-3.5">
            Envie uma mensagem <span className="inline-block">✨</span>
          </h3>

          {enviado ? (
            <div className="h-60 flex flex-col items-center justify-center text-center p-4 rounded-xl bg-white border border-[#dae3ea]">
              <CheckCircle2 className="w-10 h-10 text-[#94a6b7] mb-2" />
              <p className="text-sm font-bold text-[#111827]">
                Mensagem enviada!
              </p>
              <p className="text-xs text-[#4b5563] mt-1">
                Obrigada pelo contato. A Ivi responderá em breve!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Nome
                </label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#d8e1ea] text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:border-[#94a6b7] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  E-mail
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#d8e1ea] text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:border-[#94a6b7] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#374151] mb-1">
                  Mensagem
                </label>
                <textarea
                  rows={4}
                  required
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  placeholder="Conte um pouco sobre a sua ideia ou comissão..."
                  className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#d8e1ea] text-sm text-[#111827] placeholder:text-slate-400 focus:outline-none focus:border-[#94a6b7] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#94a6b7] hover:brightness-95 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs">
                <Send className="w-3.5 h-3.5" />
                <span>Enviar Mensagem</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContatoSection;
