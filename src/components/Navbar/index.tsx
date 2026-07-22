import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "../../assets/images/logo.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-white/95 py-2 shadow-sm backdrop-blur-md"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-8">
        {/* Logo */}
        <a href="#">
          <img
            src={logo}
            alt="Sara Venâncio"
            className={`w-auto transition-all duration-500 ${
              scrolled
                ? "h-10 md:h-14"
                : "h-10 md:h-16 invert"
            }`}
          />
        </a>

        {/* Menu Desktop */}
        <nav
          className={`hidden lg:flex items-center gap-10 text-sm uppercase tracking-[0.2em] ${
            scrolled ? "text-neutral-700" : "text-white"
          }`}
        >
          <a href="#" className="transition hover:opacity-70">
            Início
          </a>

          <a href="#sobre" className="transition hover:opacity-70">
            Sobre
          </a>

          <a href="#projetos" className="transition hover:opacity-70">
            Projetos
          </a>

          <a href="#servicos" className="transition hover:opacity-70">
            Serviços
          </a>

          <a href="#contato" className="transition hover:opacity-70">
            Contato
          </a>
        </nav>

        {/* Botão Desktop */}
        <a
          href="#contato"
          className={`hidden lg:block rounded-full px-6 py-3 text-sm uppercase tracking-[0.15em] transition-all duration-300 ${
            scrolled
              ? "bg-[var(--color-primary)] text-white hover:scale-105"
              : "border border-white text-white hover:bg-white hover:text-black"
          }`}
        >
          Orçamento
        </a>

        {/* Botão Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden transition ${
            scrolled ? "text-black" : "text-white"
          }`}
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Menu Mobile */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="border-t border-black/10 bg-white shadow-lg">
          <nav className="flex flex-col gap-6 p-6 text-sm uppercase tracking-[0.2em] text-neutral-700">
            <a href="#" onClick={() => setOpen(false)}>
              Início
            </a>

            <a href="#sobre" onClick={() => setOpen(false)}>
              Sobre
            </a>

            <a href="#projetos" onClick={() => setOpen(false)}>
              Projetos
            </a>

            <a href="#servicos" onClick={() => setOpen(false)}>
              Serviços
            </a>

            <a href="#contato" onClick={() => setOpen(false)}>
              Contato
            </a>

            <a
              href="#contato"
              className="rounded-full bg-[var(--color-primary)] px-6 py-3 text-center text-white"
            >
              Solicitar Orçamento
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}