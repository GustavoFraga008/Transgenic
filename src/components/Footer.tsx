import { Link } from "react-router-dom";
import { Anchor, Clock, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#801818] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Marca e posicionamento */}
          <div className="space-y-3 md:col-span-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white ring-1 ring-white/20">
                <Anchor className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-wide">
                  Transgenic Transporte Náutico
                </p>
                <p className="text-xs text-white/75">
                  Logística e transporte especializado de embarcações
                </p>
              </div>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-white/80">
              Operações rodoviárias de pequeno, médio e grande porte com
              planejamento técnico, equipamentos adequados e cobertura em todo o
              Brasil.
            </p>
          </div>

          {/* Navegação rápida */}
          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-white/90 uppercase">
              Navegação
            </p>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  to="/quem-somos"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  Quem Somos
                </Link>
              </li>
              <li>
                <a
                  href="/#contato"
                  className="inline-flex items-center gap-1 transition hover:text-white"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Horário de atendimento e cotação */}
          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-white/90 uppercase">
              Horário de Atendimento
            </p>
            <div className="flex items-start gap-2 text-xs leading-relaxed text-white/85">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span>Platão 24 horas, incluindo domingos e feriados.</span>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Transgenic Transporte Náutico. Todos os
            direitos reservados.
          </p>
          <div className="flex items-center gap-1.5 text-white/85">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Transporte especializado em todo o Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
