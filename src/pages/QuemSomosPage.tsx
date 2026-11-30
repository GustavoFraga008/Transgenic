import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Anchor,
  Truck,
  ShieldCheck,
  Users,
  HeartHandshake,
} from "lucide-react";

export function QuemSomosPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#801818] transition hover:underline"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Voltar para a página inicial</span>
        </Link>
      </div>

      <article className="rounded-2xl border border-black bg-white p-6 shadow-xs sm:p-10">
        <h1 className="font-['Orbitron'] text-3xl font-extrabold tracking-tight text-black uppercase sm:text-4xl">
          Quem <span className="text-[#801818]">Somos</span>
        </h1>

        <p className="mt-5 text-base leading-relaxed text-neutral-800 sm:text-lg">
          A <strong>Transgenic Serviços Especiais Ltda</strong> soma{" "}
          <strong>25 anos de transporte náutico</strong>, atuando de forma
          especializada no transporte rodoviário de barcos, lanchas, veleiros e
          todos os tipos de embarcações, com atendimento a estaleiros e
          proprietários particulares em todo o Brasil e sede e pátio em São
          Bernardo do Campo (SP).
        </p>

        <p className="mt-4 text-base leading-relaxed text-neutral-800 sm:text-lg">
          Após mais de vinte anos coordenando operações e transportando
          embarcações por todo o Brasil, criamos esta opção para levar seu barco
          via rodoviária não só quando por mar for inviável, mas para ter a
          certeza de que seu barco vai e chega seguro ao destino — pois cuidamos
          dele com o mesmo carinho com que você navega com sua família, já que
          ele faz parte da nossa história e merece atenção dedicada.
        </p>

        <div className="mt-8 grid gap-4 border-t border-black/15 pt-8 sm:grid-cols-2">
          <div className="rounded-xl border border-black/15 p-4">
            <div className="flex items-center gap-2 font-bold text-[#801818]">
              <Anchor className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Todos os Tipos de Embarcações</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
              Especialização no segmento de transporte náutico — barcos,
              lanchas, veleiros e demais embarcações — para estaleiros e
              proprietários particulares em todo o Brasil.
            </p>
          </div>

          <div className="rounded-xl border border-black/15 p-4">
            <div className="flex items-center gap-2 font-bold text-[#801818]">
              <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Frota Especializada</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
              Caminhões e carretas especializados no transporte náutico, com
              sede e pátio em São Bernardo do Campo (SP).
            </p>
          </div>

          <div className="rounded-xl border border-black/15 p-4">
            <div className="flex items-center gap-2 font-bold text-[#801818]">
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Motoristas Qualificados</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
              Equipe de motoristas profissionais altamente qualificados e
              treinados, com vasta experiência em cargas excedentes e transporte
              náutico.
            </p>
          </div>

          <div className="rounded-xl border border-black/15 p-4">
            <div className="flex items-center gap-2 font-bold text-[#801818]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Escolta Própria Credenciada</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
              Frota própria de escolta credenciada para transportar sua
              embarcação com a maior segurança possível.
            </p>
          </div>

          <div className="rounded-xl border border-black/15 p-4 sm:col-span-2">
            <div className="flex items-center gap-2 font-bold text-[#801818]">
              <HeartHandshake className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Cuidado e Segurança na Rota</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
              Operação rodoviária pensada para garantir que a embarcação vá e
              chegue segura ao destino, tratada com o carinho de quem navega em
              família.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}

export default QuemSomosPage;
