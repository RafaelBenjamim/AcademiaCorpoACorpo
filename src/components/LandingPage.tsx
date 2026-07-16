import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Waves,
  Dumbbell,
  ShieldHalf,
  HeartPulse,
  Star,
  ChevronRight,
  CheckCircle2,
  Users2,
  Sparkles,
} from "lucide-react";
import { SiInstagram } from "@icons-pack/react-simple-icons";

/**
 * ACADEMIA CORPO A CORPO — Landing Page
 * -------------------------------------------------------------
 * Dados confirmados pelo cliente:
 *  - Endereço: Av. Espanha, 880, Tibery, Uberlândia - MG
 *  - Telefone/WhatsApp: (34) 99643-6493
 *  - Horário: 06:00 às 21:30
 *  - Modalidades: Natação, Hidroginástica, Musculação, Defesa Pessoal
 *
 * ⚠️ Ver observação enviada ao usuário no chat: o Instagram oficial
 * (@acad.emiacorpoacorpo) exibe um telefone diferente (99659-9404) e
 * lista "Muay Thai" em vez de "Defesa Pessoal" na bio. Mantive os
 * dados que o usuário informou explicitamente, mas vale confirmar.
 */

const WHATSAPP_NUMBER = "5534996436493"; // (34) 99643-6493
const PHONE_DISPLAY = "(34) 99643-6493";
const TEL_LINK = "tel:+5534996436493";
const ADDRESS = "Av. Espanha, 880 - Tibery, Uberlândia - MG";
const INSTAGRAM_URL = "https://www.instagram.com/acad.emiacorpoacorpo/";
const MAPS_URL = "https://maps.app.goo.gl/VEEc6J97PhUraRek6";
const MAPS_EMBED_SRC =
  "https://www.google.com/maps?q=Av.+Espanha%2C+880%2C+Tibery%2C+Uberl%C3%A2ndia+-+MG&output=embed";

function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const NAV_LINKS = [
  { label: "Modalidades", href: "#modalidades" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Localização", href: "#localizacao" },
];

const MODALIDADES = [
  {
    icon: Waves,
    title: "Natação",
    desc: "Aulas para todas as idades, do primeiro mergulho ao aperfeiçoamento técnico.",
  },
  {
    icon: HeartPulse,
    title: "Hidroginástica",
    desc: "Treino de baixo impacto na água, ótimo para condicionamento e articulações.",
  },
  {
    icon: Dumbbell,
    title: "Musculação",
    desc: "Espaço equipado com acompanhamento de profissionais para ganho de força e saúde.",
  },
  {
    icon: ShieldHalf,
    title: "Defesa Pessoal",
    desc: "Técnicas práticas de autodefesa em um ambiente seguro e orientado.",
  },
];

const DIFERENCIAIS = [
  {
    icon: Clock,
    title: "Horário estendido",
    desc: "Funcionamento das 06h às 21h30 para caber na sua rotina, cedo ou tarde da noite.",
  },
  {
    icon: Users2,
    title: "Ambiente familiar",
    desc: "Décadas de história no bairro Tibery, com atendimento próximo de cada aluno.",
  },
  {
    icon: Sparkles,
    title: "Modalidades variadas",
    desc: "Água, força e defesa pessoal num só lugar — sem precisar treinar em academias diferentes.",
  },
  {
    icon: CheckCircle2,
    title: "Matrícula sem burocracia",
    desc: "Fale agora pelo WhatsApp e comece a treinar ainda essa semana.",
  },
];

const DEPOIMENTOS = [
  {
    nome: "Ana C.",
    texto:
      "Comecei na hidroginástica e hoje não vivo sem. Ambiente acolhedor e professores atenciosos.",
  },
  {
    nome: "Marcos T.",
    texto:
      "A musculação tem estrutura boa e o pessoal sempre corrige a postura. Recomendo demais.",
  },
  {
    nome: "Juliana R.",
    texto:
      "Minha filha faz natação lá desde os 6 anos. Evolução visível e muita segurança na água.",
  },
];

export default function AcademiaCorpoACorpoLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen bg-[#F4F8F7] text-[#0B2E38] font-body antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap');
        .font-display { font-family: 'Anton', system-ui, sans-serif; letter-spacing: 0.01em; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 22s linear infinite;
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float-slow {
          animation: float-slow 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee, .animate-float-slow { animation: none !important; }
        }

        html { scroll-behavior: smooth; }
      `}</style>

      {/* ============ NAV ============ */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B2E38]/95 backdrop-blur border-b border-white/10">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FF6B4A] flex items-center justify-center">
              <Waves className="w-5 h-5 text-[#0B2E38]" strokeWidth={2.5} />
            </div>
            <span className="font-display text-white text-base sm:text-lg leading-none tracking-wide">
              CORPO A CORPO
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-white text-sm font-semibold uppercase tracking-wide transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={waLink(
                "Olá! Vi o site e quero saber mais sobre a Academia Corpo a Corpo.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fbd5a] text-white font-bold px-5 py-2.5 rounded-full text-sm transition-colors shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle className="w-4 h-4" />
              Fale no WhatsApp
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className="md:hidden text-white p-2 -mr-2"
          >
            <Menu className="w-7 h-7" />
          </button>
        </nav>
      </header>

      {/* ============ MOBILE MENU FULLSCREEN ============ */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0B2E38] flex flex-col md:hidden">
          <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
            <span className="font-display text-white text-lg tracking-wide">
              MENU
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              className="text-white p-2"
            >
              <X className="w-7 h-7" />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2 px-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-white font-display text-3xl py-4 border-b border-white/10 flex items-center justify-between"
              >
                {link.label}
                <ChevronRight className="w-6 h-6 text-[#FF6B4A]" />
              </a>
            ))}
          </div>
          <div className="p-6 flex flex-col gap-3">
            <a
              href={waLink(
                "Olá! Vi o site e quero saber mais sobre a Academia Corpo a Corpo.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-5 py-4 rounded-full text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Falar no WhatsApp
            </a>
            <a
              href={TEL_LINK}
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-bold px-5 py-4 rounded-full text-base"
            >
              <Phone className="w-5 h-5" />
              Ligar agora
            </a>
          </div>
        </div>
      )}

      {/* ============ HERO ============ */}
      <section
        id="top"
        className="relative bg-[#0B2E38] pt-28 pb-24 sm:pt-36 sm:pb-32 overflow-hidden"
      >
        {/* decorative floating icons */}
        <div className="absolute -top-6 right-4 sm:right-16 text-white/10 animate-float-slow">
          <Waves className="w-28 h-28 sm:w-40 sm:h-40" strokeWidth={1} />
        </div>
        <div
          className="absolute bottom-10 left-2 sm:left-10 text-[#FF6B4A]/10 animate-float-slow"
          style={{ animationDelay: "1.5s" }}
        >
          <Dumbbell className="w-20 h-20 sm:w-32 sm:h-32" strokeWidth={1} />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 text-[#8FD8C4] text-xs sm:text-sm font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            Matrículas abertas no Tibery
          </span>

          <h1 className="font-display text-white text-4xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl mx-auto">
            ÁGUA, FORÇA E DISCIPLINA
            <span className="block text-[#FF6B4A]">EM UM SÓ LUGAR</span>
          </h1>

          <p className="mt-6 text-white/70 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Natação, hidroginástica, musculação e defesa pessoal para todas as
            idades — a poucos minutos de você, no coração do Tibery, em
            Uberlândia.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={waLink(
                "Olá! Quero começar a treinar na Academia Corpo a Corpo. Pode me passar mais informações?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fbd5a] text-white font-bold px-8 py-4 rounded-full text-base transition-colors shadow-xl shadow-[#25D366]/25"
            >
              <MessageCircle className="w-5 h-5" />
              Quero treinar agora
            </a>
            <a
              href="#modalidades"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/30 hover:bg-white/10 text-white font-bold px-8 py-4 rounded-full text-base transition-colors"
            >
              Ver modalidades
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/60 text-sm">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FF6B4A]" /> 06h às 21h30
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF6B4A]" /> Av. Espanha, 880 -
              Tibery
            </span>
          </div>
        </div>
      </section>

      {/* ============ TICKER ============ */}
      <div className="bg-[#FF6B4A] overflow-hidden py-3 border-y border-black/5">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              {[
                "MATRÍCULAS ABERTAS",
                "VAGAS LIMITADAS POR TURMA",
                "TRAGA UM AMIGO E TREINE JUNTO",
                "AULA EXPERIMENTAL DISPONÍVEL",
                "COMECE ESSA SEMANA",
              ].map((txt, idx) => (
                <span
                  key={idx}
                  className="flex items-center text-white font-display text-sm sm:text-base px-6 tracking-wide"
                >
                  {txt}
                  <span className="mx-6 text-[#0B2E38]">●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ============ MODALIDADES ============ */}
      <section id="modalidades" className="py-16 sm:py-24 bg-[#F4F8F7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-[#FF6B4A] font-bold text-sm uppercase tracking-widest">
              Nossas modalidades
            </span>
            <h2 className="font-display text-3xl sm:text-5xl mt-2 leading-tight">
              Treine do seu jeito
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MODALIDADES.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.title}
                  className="group bg-white rounded-2xl p-6 border border-[#0B2E38]/5 hover:border-[#FF6B4A]/40 hover:shadow-xl hover:shadow-[#0B2E38]/5 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#0B2E38] group-hover:bg-[#FF6B4A] flex items-center justify-center mb-5 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-xl mb-2 tracking-wide">
                    {m.title}
                  </h3>
                  <p className="text-[#0B2E38]/60 text-sm leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ DIFERENCIAIS ============ */}
      <section
        id="diferenciais"
        className="py-16 sm:py-24 bg-[#0B2E38] relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
          <div className="max-w-2xl mb-12">
            <span className="text-[#8FD8C4] font-bold text-sm uppercase tracking-widest">
              Por que a Corpo a Corpo
            </span>
            <h2 className="font-display text-3xl sm:text-5xl mt-2 leading-tight text-white">
              Nossos diferenciais
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {DIFERENCIAIS.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="flex gap-4 bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] transition-colors"
                >
                  <div className="w-12 h-12 shrink-0 rounded-full bg-[#FF6B4A]/15 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#FF6B4A]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-white tracking-wide mb-1">
                      {d.title}
                    </h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {d.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ DEPOIMENTOS ============ */}
      <section id="depoimentos" className="py-16 sm:py-24 bg-[#F4F8F7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-3">
            <span className="text-[#FF6B4A] font-bold text-sm uppercase tracking-widest">
              Depoimentos
            </span>
            <h2 className="font-display text-3xl sm:text-5xl mt-2 leading-tight">
              Quem treina, aprova
            </h2>
          </div>
          <p className="text-xs text-[#0B2E38]/40 mb-10">
            * Depoimentos ilustrativos, usados como exemplo de layout —
            substitua pelos relatos reais dos seus alunos.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {DEPOIMENTOS.map((d) => (
              <div
                key={d.nome}
                className="bg-white rounded-2xl p-6 border border-[#0B2E38]/5 flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FF6B4A] text-[#FF6B4A]"
                    />
                  ))}
                </div>
                <p className="text-[#0B2E38]/70 text-sm leading-relaxed flex-1">
                  "{d.texto}"
                </p>
                <span className="mt-5 font-display text-sm tracking-wide">
                  — {d.nome}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="py-14 sm:py-20 bg-[#FF6B4A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl sm:text-5xl text-[#0B2E38] leading-tight">
            SUA VAGA ESTÁ TE ESPERANDO
          </h2>
          <p className="mt-4 text-[#0B2E38]/80 text-base sm:text-lg max-w-xl mx-auto">
            Fale agora com a nossa equipe no WhatsApp e garanta sua matrícula
            ainda essa semana.
          </p>
          <a
            href={waLink(
              "Olá! Quero garantir minha matrícula na Academia Corpo a Corpo.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 bg-[#0B2E38] hover:bg-[#0B2E38]/90 text-white font-bold px-8 py-4 rounded-full text-base transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Garantir minha vaga
          </a>
        </div>
      </section>

      {/* ============ LOCALIZAÇÃO ============ */}
      <section id="localizacao" className="py-16 sm:py-24 bg-[#F4F8F7]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-[#FF6B4A] font-bold text-sm uppercase tracking-widest">
              Onde estamos
            </span>
            <h2 className="font-display text-3xl sm:text-5xl mt-2 leading-tight">
              Venha nos conhecer
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-[#0B2E38]/5 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="w-full h-64 sm:h-80 lg:h-full min-h-[280px]">
                <iframe
                  title="Mapa - Academia Corpo a Corpo"
                  src={MAPS_EMBED_SRC}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: 280 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-6 sm:p-10 flex flex-col justify-center">
                <h3 className="font-display text-2xl tracking-wide mb-4">
                  Unidade Tibery
                </h3>

                <div className="space-y-3 text-sm text-[#0B2E38]/70">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#FF6B4A] shrink-0 mt-0.5" />
                    <span>{ADDRESS}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#FF6B4A] shrink-0 mt-0.5" />
                    <span>Todos os dias, 06h às 21h30</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#FF6B4A] shrink-0 mt-0.5" />
                    <span>{PHONE_DISPLAY}</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    href={waLink(
                      "Olá! Gostaria de saber como chegar até a Academia Corpo a Corpo.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fbd5a] text-white font-bold px-6 py-3.5 rounded-full text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp da unidade
                  </a>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#0B2E38]/15 hover:bg-[#0B2E38]/5 font-bold px-6 py-3.5 rounded-full text-sm transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    Abrir no Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-[#0B2E38] pt-14 pb-28 md:pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-full bg-[#FF6B4A] flex items-center justify-center">
                  <Waves className="w-5 h-5 text-[#0B2E38]" strokeWidth={2.5} />
                </div>
                <span className="font-display text-white text-base tracking-wide">
                  CORPO A CORPO
                </span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed">
                Natação, hidroginástica, musculação e defesa pessoal no bairro
                Tibery, Uberlândia - MG.
              </p>
            </div>

            <div>
              <h4 className="text-white font-display text-sm tracking-widest mb-4">
                CONTATO
              </h4>
              <ul className="space-y-3 text-sm text-white/60">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#FF6B4A]" />
                  <a href={TEL_LINK} className="hover:text-white">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF6B4A]" />
                  {ADDRESS}
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#FF6B4A]" />
                  06h às 21h30
                </li>
                <li className="flex items-center gap-2">
                  <SiInstagram className="w-4 h-4 text-[#FF6B4A]" size={16} />.
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    @acad.emiacorpoacorpo
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-display text-sm tracking-widest mb-4">
                COMECE AGORA
              </h4>
              <a
                href={waLink(
                  "Olá! Vim pelo site e quero saber mais sobre a Academia Corpo a Corpo.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fbd5a] text-white font-bold px-5 py-3 rounded-full text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <p className="pt-6 text-center text-white/30 text-xs">
            © {new Date().getFullYear()} Academia Corpo a Corpo. Todos os
            direitos reservados.
          </p>
        </div>
      </footer>

      {/* ============ FLOATING WHATSAPP (desktop) ============ */}
      <a
        href={waLink(
          "Olá! Vim pelo site e quero saber mais sobre a Academia Corpo a Corpo.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 bg-[#25D366] hover:bg-[#1fbd5a] text-white font-bold px-5 py-4 rounded-full shadow-2xl shadow-black/20 transition-transform hover:scale-105"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        WhatsApp
      </a>

      {/* ============ FIXED MOBILE BOTTOM BAR ============ */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#0B2E38]/10 grid grid-cols-2 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <a
          href={TEL_LINK}
          className="flex items-center justify-center gap-2 py-4 text-[#0B2E38] font-bold text-sm border-r border-[#0B2E38]/10"
        >
          <Phone className="w-4 h-4" />
          Ligar
        </a>
        <a
          href={waLink(
            "Olá! Vim pelo site e quero saber mais sobre a Academia Corpo a Corpo.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-4 bg-[#25D366] text-white font-bold text-sm"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
