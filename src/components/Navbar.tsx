import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  function handleFaleConosco() {
    setMenuAberto(false);
    if (location.pathname === "/") {
      document
        .getElementById("contato")
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#contato");
    }
  }

  return (
    <header className="w-full bg-[#801818] text-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => {
              setMenuAberto(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Ir para a página inicial"
            className="inline-flex shrink-0 cursor-pointer items-center rounded-lg bg-white px-2 py-1 shadow-xs transition hover:opacity-95 sm:px-2.5 sm:py-1.5"
          >
            <img
              src="/images/logotransgenic.jpg"
              alt="Transgenic Transporte Náutico"
              className="h-9 w-auto max-w-[130px] object-contain sm:h-11 sm:max-w-[150px]"
            />
          </Link>

          {/* Navegação Desktop / Tablet */}
          <nav className="hidden shrink-0 items-center gap-2.5 text-xs font-semibold md:flex lg:gap-3 lg:text-sm">
            <Link
              to="/quem-somos"
              className="whitespace-nowrap rounded-lg border-2 border-white px-3.5 py-1.5 text-white transition hover:bg-white hover:text-[#801818]"
            >
              Quem Somos
            </Link>
            <button
              type="button"
              onClick={handleFaleConosco}
              className="cursor-pointer whitespace-nowrap rounded-lg border-2 border-white px-3.5 py-1.5 text-white transition hover:bg-white hover:text-[#801818]"
            >
              Cotação
            </button>
          </nav>

          {/* Botão Mobile */}
          <button
            type="button"
            onClick={() => setMenuAberto((prev) => !prev)}
            aria-expanded={menuAberto}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-white p-2 text-white transition hover:bg-white hover:text-[#801818] md:hidden"
          >
            {menuAberto ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Dropdown Mobile */}
      {menuAberto && (
        <div className="border-t border-white/20 px-4 pt-3 pb-4 md:hidden">
          <nav className="flex flex-col gap-2.5 text-sm font-semibold">
            <Link
              to="/quem-somos"
              onClick={() => setMenuAberto(false)}
              className="w-full rounded-lg border-2 border-white px-4 py-2 text-center text-white transition hover:bg-white hover:text-[#801818]"
            >
              Quem Somos
            </Link>
            <Link
              to="/cotacao"
              onClick={() => setMenuAberto(false)}
              className="w-full rounded-lg border-2 border-white px-4 py-2 text-center text-white transition hover:bg-white hover:text-[#801818]"
            >
              Orçamento
            </Link>
            <button
              type="button"
              onClick={handleFaleConosco}
              className="w-full cursor-pointer rounded-lg border-2 border-white px-4 py-2 text-center text-white transition hover:bg-white hover:text-[#801818]"
            >
              Fale Conosco
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
