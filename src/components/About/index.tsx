import sara from "../../assets/images/sara.png";
export default function About() {
  return (
    <section
      id="sobre"
      className="bg-white py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-8 lg:grid-cols-1 lg:grid-cols-2">

        <div>

          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-neutral-500">
            Sobre
          </p>

          <h2 className="mb-8 text-4xl md:text-6xl leading-tight text-neutral-900">
            Criando Espaços
            <br />
            Que refletem
            <br />
            quem você é.
          </h2>

          <p className="mb-6 text-lg leading-10 text-neutral-600">
            Cada projeto nasce da compreensão da rotina, dos desejos e da
            personalidade de quem irá viver o espaço. Mais do que criar ambientes
            bonitos, buscamos entregar conforto, funcionalidade e identidade em
            cada detalhe.
          </p>

          <p className="text-lg leading-9 text-neutral-600">
            Atuamos em projetos residenciais, comerciais e interiores,
            acompanhando cada etapa com atenção, criatividade e excelência.
          </p>

        </div>

        <div>

          <img
            src={sara}
            alt="Sara Venâncio"
            className="h-[700px] w-full rounded-[40px] object-cover shadow-2xl"
          />

        </div>
        <div className="mt-12 border-l-2 border-[#c7a27b] pl-6">
          <p className="text-2xl italic text-neutral-700">
          "Acredito que cada ambiente deve contar uma história."
          </p>

          <p className="mt-4 text-sm uppercase tracking-[.3em] text-[var(--color-primary)]">
           Sara Venâncio
          </p>
        </div>

      </div>
    </section>
  );
}