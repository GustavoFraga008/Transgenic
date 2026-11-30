export function Footer() {
  return (
    <footer className="bg-[#801818] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs sm:flex-row sm:px-6 lg:px-8">
        <p className="font-medium">
          © {new Date().getFullYear()} Transgenic Transporte Náutico. Todos os direitos reservados.
        </p>
        <p className="text-white/80">
          Transporte especializado de embarcações em todo o Brasil.
        </p>
      </div>
    </footer>
  );
}