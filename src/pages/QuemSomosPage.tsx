import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Anchor,
  Truck,
  ShieldCheck,
  Users,
  HeartHandshake,
  MapPin,
  Award,
} from "lucide-react";

const PILARES = [
  {
    titulo: "Todos os Tipos de Embarcações",
    descricao:
      "Especialização no segmento de transporte náutico — barcos, lanchas, veleiros e demais embarcações — para estaleiros e proprietários particulares em todo o Brasil.",
    Icone: Anchor,
  },
  {
    titulo: "Frota Especializada",
    descricao:
      "Caminhões e carretas especializados no transporte náutico, com sede e pátio estruturado em São Bernardo do Campo (SP).",
    Icone: Truck,
  },
  {
    titulo: "Motoristas Qualificados",
    descricao:
      "Equipe de motoristas profissionais altamente qualificados e treinados, com vasta experiência em cargas excedentes e transporte náutico.",
    Icone: Users,
  },
  {
    titulo: "Escolta Própria Credenciada",
    descricao:
      "Frota própria de escolta credenciada para acompanhar o trajeto e transportar sua embarcação com a maior segurança possível.",
    Icone: ShieldCheck,
  },
];

export function QuemSomosPage() {
  return (
    <main className="w-full flex-1 bg-white text-neutral-900">
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Voltar */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#801818] transition hover:opacity-80"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </Link>
        </div>

        {/* Bloco Hero Institucional */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Texto principal */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#801818]/20 bg-[#801818]/5 px-3.5 py-1 text-xs font-bold tracking-wider text-[#801818] uppercase">
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>25 Anos de Tradição</span>
            </div>

            <h1 className="mt-4 font-['Orbitron'] text-3xl leading-tight font-extrabold tracking-tight text-neutral-950 uppercase sm:text-4xl lg:text-[2.6rem]">
              Quem <span className="text-[#801818]">Somos</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
              A{" "}
              <strong className="font-semibold text-neutral-950">
                Transgenic Serviços Especiais Ltda
              </strong>{" "}
              soma{" "}
              <strong className="font-semibold text-neutral-950">
                25 anos de transporte náutico
              </strong>
              , atuando de forma especializada no transporte rodoviário de
              barcos, lanchas, veleiros e todos os tipos de embarcações, com
              atendimento a estaleiros e proprietários particulares em todo o
              Brasil.
            </p>

            <p className="mt-4 text-base leading-relaxed text-neutral-700 sm:text-lg">
              Após mais de vinte anos coordenando operações por todo o país,
              estruturamos uma operação rodoviária completa para levar seu barco
              não só quando o trajeto por mar for inviável, mas com a certeza de
              que ele vai e chega seguro ao destino — tratado com o mesmo
              carinho com que você navega com a sua família.
            </p>

            {/* Métricas / Destaques rápidos */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-neutral-200 pt-6 sm:gap-4">
              <div>
                <p className="font-['Orbitron'] text-xl font-extrabold text-[#801818] sm:text-2xl">
                  +25
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-600 sm:text-sm">
                  Anos de experiência
                </p>
              </div>
              <div>
                <p className="font-['Orbitron'] text-xl font-extrabold text-neutral-950 sm:text-2xl">
                  Brasil
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-600 sm:text-sm">
                  Atendimento nacional
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1 font-['Orbitron'] text-xl font-extrabold text-neutral-950 sm:text-2xl">
                  <span>SBC</span>
                  <MapPin
                    className="h-4 w-4 text-[#801818]"
                    aria-hidden="true"
                  />
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-600 sm:text-sm">
                  Sede e pátio em SP
                </p>
              </div>
            </div>
          </div>

          {/* Imagem principal única com enquadramento completo */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-sm">
              <img
                src="/images/barco-02.jpg"
                alt="Embarcação transportada com estrutura especializada Transgenic"
                className="aspect-[4/3] w-full object-cover object-center transition duration-500 hover:scale-[1.02]"
              />
              <figcaption className="border-t border-neutral-200 bg-white px-5 py-3.5 text-xs font-medium text-neutral-600 sm:text-sm">
                Planejamento técnico, carretas dedicadas e acompanhamento do
                embarque à entrega em todo o Brasil.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Pilares da Operação */}
        <section className="mt-16 lg:mt-24">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#801818] uppercase">
              Estrutura & Compromisso
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-neutral-950 sm:text-3xl">
              O que sustenta cada operação
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {PILARES.map(({ titulo, descricao, Icone }) => (
              <div
                key={titulo}
                className="rounded-2xl border border-neutral-200 bg-neutral-50/70 p-6 transition hover:border-[#801818]/40 hover:bg-white hover:shadow-sm"
              >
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
            ))}
          </div>

          {/* Card de destaque Cuidado e Segurança */}
          <div className="mt-6 rounded-2xl border border-[#801818]/20 bg-[#801818]/[0.03] p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#801818] text-white">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-neutral-950">
                  Cuidado e Segurança na Rota
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
                  Operação rodoviária pensada para garantir que a embarcação vá
                  e chegue segura ao destino, tratada com atenção dedicada em
                  cada quilômetro — como se estivéssemos navegando com a nossa
                  própria família.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final para Cotação */}
        <section className="mt-16 rounded-3xl bg-[#801818] px-6 py-10 text-center text-white shadow-md sm:px-12 lg:mt-20">
          <h2 className="font-['Orbitron'] text-xl font-extrabold uppercase sm:text-2xl">
            Pronto para transportar sua embarcação?
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-white/85 sm:text-base">
            Fale com nossa equipe técnica e receba uma avaliação completa de
            rota, equipamento e orçamento.
          </p>
          <div className="mt-6">
            <Link
              to="/cotacao"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#801818] shadow-sm transition hover:bg-white/90"
            >
              <span>Solicitar Cotação</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default QuemSomosPage;
