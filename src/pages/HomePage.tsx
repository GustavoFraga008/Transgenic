import { Link } from "react-router-dom";
import {
  MapPin,
  ShieldCheck,
  Truck,
  Phone,
  Anchor,
  PlayCircle,
  HeartHandshake,
  ExternalLink,
  MessageCircle,
  Mail,
} from "lucide-react";
import BoatCarousel from "../components/BoatCarousel";

const WHATSAPP_NUMERO = "5511982444935";
const MENSAGEM_PADRAO =
  "Olá! Vim pelo site da Transgenic e gostaria de solicitar uma cotação de transporte náutico.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(MENSAGEM_PADRAO)}`;

export function HomePage() {
  return (
    <main className="w-full flex-1">
      <section aria-label="Destaque">
        <BoatCarousel>
          <div className="max-w-md lg:max-w-lg">
            <h1 className="font-['Orbitron'] text-2xl leading-tight font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-[2.5rem]">
              Sua embarcação com
              <span className="block">segurança e</span>
              <span className="block">cuidado</span>
            </h1>

            <p className="mt-3.5 max-w-sm text-sm leading-relaxed font-medium text-white/90 sm:max-w-md sm:text-base">
              Especialistas em logística e transporte náutico pesado em todo o
              Brasil.
            </p>

            <div className="mt-5">
              <Link
                to="/cotacao"
                className="inline-flex items-center justify-center rounded-md bg-[#801818] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#9c1f1f]"
              >
                Solicitar Cotação Agora
              </Link>
            </div>
          </div>
        </BoatCarousel>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section id="servicos" className="mt-8 border-t border-black pt-16">
          <h2 className="text-center text-2xl font-bold text-black sm:text-3xl">
            Nossos <span className="text-[#801818]">Serviços</span>
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-black bg-white p-6 shadow-xs">
              <h3 className="flex items-center justify-between gap-2 text-lg font-bold text-[#801818]">
                <span>Transporte Nacional</span>
                <MapPin className="h-5 w-5 shrink-0" />
              </h3>
              <p className="mt-2 text-sm text-neutral-700">
                Roteirização dedicada entre marinas, estaleiros e destinos em
                todo o Brasil.
              </p>
            </div>
            <div className="rounded-2xl border border-black bg-white p-6 shadow-xs">
              <h3 className="flex items-center justify-between gap-2 text-lg font-bold text-[#801818]">
                <span>Carretas Especializadas</span>
                <Truck className="h-5 w-5 shrink-0" />
              </h3>
              <p className="mt-2 text-sm text-neutral-700">
                Equipamentos adaptados para diferentes cascos, pesos e dimensões
                náuticas.
              </p>
            </div>
            <div className="rounded-2xl border border-black bg-white p-6 shadow-xs">
              <h3 className="flex items-center justify-between gap-2 text-lg font-bold text-[#801818]">
                <span>Acompanhamento Total</span>
                <ShieldCheck className="h-5 w-5 shrink-0" />
              </h3>
              <p className="mt-2 text-sm text-neutral-700">
                Suporte do embarque à entrega com seguro e equipe experiente.
              </p>
            </div>
          </div>
        </section>

        <section
          id="forma-de-trabalho"
          className="mt-20 border-t border-black pt-16 text-center"
        >
          <h2 className="text-2xl font-bold text-black sm:text-3xl">
            Nossa <span className="text-[#801818]">Forma de Trabalho</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-neutral-700">
            Cuidamos do seu barco com o mesmo carinho e atenção com que você
            navega com a sua família, aliando cavalos mecânicos, pranchas
            rebaixadas e dedicação em cada etapa.
          </p>

          <div className="mt-10 overflow-hidden rounded-2xl border border-black bg-white text-left shadow-xs">
            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#801818]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#801818]">
                  <Anchor className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Cuidado em cada detalhe</span>
                </span>
                <h3 className="mt-3 flex items-center gap-2 text-xl font-extrabold text-black sm:text-2xl">
                  <PlayCircle
                    className="h-6 w-6 shrink-0 text-[#801818]"
                    aria-hidden="true"
                  />
                  <span>
                    Saída do Curruíra 42{" "}
                    <span className="text-[#801818]">na prática</span>
                  </span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  Registro real da saída e movimentação do Curruíra 42 (
                  <em>Agenores</em>) do estaleiro, refletindo o respeito à
                  embarcação e a tranquilidade de quem confia a viagem à nossa
                  equipe.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-neutral-800">
                  <li className="flex items-start gap-2.5">
                    <HeartHandshake
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#801818]"
                      aria-hidden="true"
                    />
                    <span>Atenção e cuidado desde a saída do estaleiro</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Anchor
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#801818]"
                      aria-hidden="true"
                    />
                    <span>
                      Fixação e calçamento pensados para proteger o casco
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#801818]"
                      aria-hidden="true"
                    />
                    <span>Acompanhamento responsável até o destino final</span>
                  </li>
                </ul>

                <div className="mt-6">
                  <a
                    href="https://www.youtube.com/watch?v=EDLvAjpGSkY"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#801818] bg-transparent px-4 py-2 text-sm font-bold text-[#801818] transition hover:bg-[#801818] hover:text-white"
                  >
                    <span>Ver no YouTube</span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-black bg-black">
                  <iframe
                    className="h-full w-full"
                    src="https://www.youtube.com/embed/EDLvAjpGSkY"
                    title="Saída do Curruíra 42 - Agenores"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contato"
          className="mt-20 scroll-mt-6 rounded-2xl bg-[#801818] px-6 py-12 text-center text-white shadow-md sm:px-12"
        >
          <h2 className="flex items-center justify-center gap-2.5 text-2xl font-extrabold sm:text-3xl">
            <span>Solicite sua Cotação</span>
            <Phone
              className="h-6 w-6 shrink-0 sm:h-7 sm:w-7"
              aria-hidden="true"
            />
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            Informe o modelo da embarcação, origem e destino para receber um
            orçamento personalizado.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white bg-transparent px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#801818]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
            <Link
              to="/cotacao"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white bg-transparent px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#801818]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Mande um e-mail</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default HomePage;
