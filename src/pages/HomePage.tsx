import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  ShieldCheck,
  Truck,
  Phone,
  Anchor,
  Mail,
  CheckCircle2,
} from "lucide-react";
import BoatCarousel from "../components/BoatCarousel";

type TipoPorte = "grande" | "pequeno";

interface VideoDestaque {
  id: string;
  titulo: string;
  arquivo: string;
  poster: string;
  descricaoAcessivel: string;
}

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefereMenosMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefereMenosMovimento) {
      setVisivel(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisivel(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transform transition-all duration-700 ease-out ${
        visivel ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// Ordem alinhada aos serviços, usando os nomes exatos da pasta public/videos
const QUATRO_VIDEOS: VideoDestaque[] = [
  {
    id: "transporte-dia",
    titulo: "Transporte Diurno",
    arquivo: "Transporte_dia.mp4",
    poster: "/images/transporte-dia.jpg",
    descricaoAcessivel: "Vídeo de transporte rodoviário diurno",
  },
  {
    id: "transporte-noite",
    titulo: "Transporte Noturno",
    arquivo: "Transporte_noite.mp4",
    poster: "/images/transporte-noite.jpg",
    descricaoAcessivel: "Vídeo de transporte rodoviário noturno",
  },
  {
    id: "indo-para-agua",
    titulo: "Indo para a Água",
    arquivo: "Indo para Água.mp4",
    poster: "/images/indo-para-agua.jpg",
    descricaoAcessivel: "Vídeo de operação indo para a água",
  },
  {
    id: "retirando-da-agua",
    titulo: "Retirando da Água",
    arquivo: "Retirando da Água.mp4",
    poster: "/images/retirando-da-agua.jpg",
    descricaoAcessivel: "Vídeo de operação retirando da água",
  },
];

const SERVICOS = [
  {
    titulo: "Transporte Nacional",
    descricao:
      "Roteirização dedicada entre marinas, estaleiros, rampas e destinos em todo o Brasil.",
    Icone: MapPin,
  },
  {
    titulo: "Carretas Especializadas",
    descricao:
      "Conjuntos, pranchas rebaixadas e berços adaptados ao peso e formato de cada casco.",
    Icone: Truck,
  },
  {
    titulo: "Acompanhamento Total",
    descricao:
      "Cuidado do embarque à entrega com seguro e equipe experiente em operações náuticas.",
    Icone: ShieldCheck,
  },
];

const DIFERENCIAIS = [
  "Atendimento dedicado para Grande e Pequeno Porte",
  "Seguro e planejamento de rota em todo o Brasil",
  "Cuidado técnico com casco, calçamento e amarração",
  "Contato direto com a equipe para orçamento rápido",
];

const ATENDIMENTO: Record<
  TipoPorte,
  {
    rotulo: string;
    descricao: string;
    whatsapp: string;
    mensagem: string;
    rotaEmail: string;
  }
> = {
  grande: {
    rotulo: "Grande Porte",
    descricao: "Lanchas maiores, veleiros, iates e cargas pesadas indivisíveis",
    whatsapp: "5511982444935",
    mensagem:
      "Olá! Vim pelo site da Transgenic e gostaria de solicitar uma cotação de transporte náutico de Grande Porte.",
    rotaEmail: "/cotacao?tipo=grande",
  },
  pequeno: {
    rotulo: "Pequeno Porte",
    descricao: "Jet skis, barcos de alumínio, pequenas lanchas e cargas leves",
    whatsapp: "5511963524950",
    mensagem:
      "Olá! Vim pelo site da Transgenic e gostaria de solicitar uma cotação de transporte náutico de Pequeno Porte.",
    rotaEmail: "/cotacao?tipo=pequeno",
  },
};

export function HomePage() {
  const [tipoPorte, setTipoPorte] = useState<TipoPorte>("grande");

  const atendimentoAtual = ATENDIMENTO[tipoPorte];
  const whatsappUrl = `https://wa.me/${atendimentoAtual.whatsapp}?text=${encodeURIComponent(atendimentoAtual.mensagem)}`;

  return (
    <main className="w-full flex-1 bg-white text-neutral-900">
      {/* Carrossel principal mantido */}
      <section aria-label="Destaque">
        <BoatCarousel>
          <div className="max-w-lg lg:max-w-xl">
            <h1 className="font-['Orbitron'] text-xl leading-snug font-extrabold tracking-tight text-white uppercase sm:text-2xl lg:text-3xl">
              Há 25 anos cuidamos da sua embarcação com o mesmo carinho com que
              você navega com a sua família.
            </h1>

            <p className="mt-3.5 max-w-sm text-sm leading-relaxed font-medium text-white/90 sm:max-w-md sm:text-base">
              Especialistas em logística e transporte náutico pesado em todo o
              Brasil.
            </p>

            <div className="mt-5">
              <Link
                to="/cotacao"
                className="inline-flex items-center justify-center rounded-md border-2 border-white bg-transparent px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:border-[#801818] hover:bg-[#801818] hover:text-white"
              >
                Solicitar Cotação Agora
              </Link>
            </div>
          </div>
        </BoatCarousel>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        {/* Serviços */}
        <section id="servicos">
          <RevealOnScroll className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#801818] uppercase">
              Soluções em Logística Náutica
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
              Transporte de embarcações com{" "}
              <span className="text-[#801818]">alto padrão</span>
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              Do planejamento da rota ao posicionamento final, cada etapa é
              conduzida com responsabilidade e equipamentos adequados.
            </p>
          </RevealOnScroll>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SERVICOS.map(({ titulo, descricao, Icone }, idx) => (
              <RevealOnScroll key={titulo} delayMs={idx * 100}>
                <div className="h-full rounded-2xl border border-neutral-200 bg-neutral-50/60 p-6 transition hover:border-[#801818]/40 hover:bg-white hover:shadow-sm">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#801818]/10 text-[#801818]">
                    <Icone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-neutral-950">
                    {titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {descricao}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      </div>

      {/* 4 Vídeos lado a lado com colunas ampliadas */}
      <section
        id="videos-operacoes"
        className="mx-auto mt-14 w-full max-w-[1600px] px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {QUATRO_VIDEOS.map((video, idx) => {
            const videoSrc = encodeURI(`/videos/${video.arquivo}`);
            const posterSrc = encodeURI(video.poster);

            return (
              <RevealOnScroll key={video.id} delayMs={idx * 90}>
                <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 shadow-xs">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
                    <video
                      src={videoSrc}
                      poster={posterSrc}
                      aria-label={video.descricaoAcessivel}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      controlsList="nodownload"
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-neutral-800 bg-neutral-900 px-3.5 py-2.5 text-center text-xs font-bold tracking-wider text-white uppercase">
                    {video.titulo}
                  </figcaption>
                </figure>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* Faixa de Diferenciais */}
        <RevealOnScroll className="mt-24">
          <section className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="text-xs font-bold tracking-widest text-[#801818] uppercase">
                  Por que escolher a Transgenic
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
                  Segurança e precisão em cada quilômetro
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  Cada embarcação exige atenção própria. Nossa equipe avalia
                  dimensões, acessos e trajeto para entregar um transporte
                  tranquilo do início ao fim.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                {DIFERENCIAIS.map((item, idx) => (
                  <RevealOnScroll key={item} delayMs={idx * 80}>
                    <div className="flex h-full items-start gap-2.5 rounded-2xl border border-neutral-200 bg-white p-4 text-sm font-medium text-neutral-800 shadow-2xs">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#801818]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </section>
        </RevealOnScroll>

        {/* Seção de Contato / Cotação */}
        <RevealOnScroll className="mt-24">
          <section
            id="contato"
            className="scroll-mt-6 rounded-3xl bg-gradient-to-br from-[#801818] via-[#6b1414] to-[#4a0d0d] px-6 py-12 text-center text-white shadow-lg sm:px-12"
          >
            <h2 className="flex items-center justify-center gap-2.5 text-2xl font-extrabold sm:text-3xl">
              <span>Solicite sua Cotação</span>
              <Phone
                className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
                aria-hidden="true"
              />
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
              Escolha o porte da embarcação ou carga e fale com a equipe certa
              pelo WhatsApp ou e-mail.
            </p>

            <div
              role="tablist"
              aria-label="Porte para atendimento"
              className="mx-auto mt-7 inline-flex flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-black/30 p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tipoPorte === "grande"}
                onClick={() => setTipoPorte("grande")}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  tipoPorte === "grande"
                    ? "bg-white text-[#801818] shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Anchor className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Grande Porte</span>
                {tipoPorte === "grande" && (
                  <span
                    className="h-2 w-2 rounded-full bg-[#801818]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={tipoPorte === "pequeno"}
                onClick={() => setTipoPorte("pequeno")}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                  tipoPorte === "pequeno"
                    ? "bg-white text-[#801818] shadow-sm"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Anchor className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pequeno Porte</span>
                {tipoPorte === "pequeno" && (
                  <span
                    className="h-2 w-2 rounded-full bg-[#801818]"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>

            <p className="mt-3 text-xs text-white/90 sm:text-sm">
              Selecionado:{" "}
              <strong className="font-extrabold text-white">
                {atendimentoAtual.rotulo}
              </strong>{" "}
              <span className="text-white/75">
                — {atendimentoAtual.descricao}
              </span>
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#128C7E] shadow-md transition hover:bg-neutral-100 hover:shadow-lg"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#25D366]"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.82 14.01c-.24.68-1.41 1.3-1.96 1.38-.5.08-1.14.11-1.84-.11-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.65-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.73-.16 1.41Z" />
                </svg>
                <span>Falar no WhatsApp</span>
              </a>

              <Link
                to={atendimentoAtual.rotaEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#801818] shadow-md transition hover:bg-neutral-100 hover:shadow-lg"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-[#801818]"
                  aria-hidden="true"
                />
                <span>Enviar e-mail</span>
              </Link>
            </div>
          </section>
        </RevealOnScroll>
      </div>
    </main>
  );
}

export default HomePage;
