import { Globe, Mail, Phone } from "lucide-react";
import logo from "../../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-olive)]">
      <div className="mx-auto max-w-7xl px-8 py-28">

        <div className="grid gap-20 lg:grid-cols-3">

          <div>
            <span className="uppercase tracking-[.4em] text-[var(--color-primary)]">
              Arquitetura
            </span>

            <img
              src={logo}
              alt="Sara Venâncio"
              className="mt-6 h-20"
            />
          </div>

          <div>
            <h3 className="mb-8 text-2xl">
              Navegação
            </h3>

            <div className="flex flex-col gap-5 text-neutral-400">

              <a href="#sobre">Sobre</a>
              <a href="#projetos">Projetos</a>
              <a href="#servicos">Serviços</a>
              <a href="#contato">Contato</a>

            </div>
          </div>

          <div>

            <h3 className="mb-8 text-2xl">
              Contato
            </h3>

            <div className="space-y-5 text-neutral-400">

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>(27) 99999-9999</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>contato@saravenancio.com.br</span>
              </div>

              <div className="flex items-center gap-3">
                <Globe size={18} />
                <span>@saravenancio.arq</span>
              </div>

            </div>

          </div>

        </div>

        <div className="mt-24 border-t border-white/10 pt-10 text-center text-neutral-500">
          © {new Date().getFullYear()} Sara Venâncio Arquitetura • Desenvolvido por Marcelo Dias.
        </div>

      </div>
    </footer>
  );
}