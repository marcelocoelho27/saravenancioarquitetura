export default function CTA() {
  return (
    <section
      id="contato"
      className="bg-[#faf8f5] py-32"
    >
      <div className="mx-auto max-w-5xl rounded-[40px] bg-[#2c2c2c] px-10 py-24 text-center text-white">

        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#d2b48c]">
          Vamos conversar
        </p>

        <h2 className="mx-auto mb-8 max-w-3xl text-6xl leading-tight">
          Seu projeto começa
          <br />
          com uma boa conversa.
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-lg leading-8 text-neutral-300">
          Conte um pouco sobre sua ideia e vamos desenvolver um projeto
          exclusivo para transformar seu espaço em algo único.
        </p>

        <div className="flex flex-col justify-center gap-5 sm:flex-row">

          <a
            href="https://wa.me/5500000000000"
            className="rounded-full bg-[#d2b48c] px-10 py-4 font-medium text-black transition hover:scale-105"
          >
            Solicitar Orçamento
          </a>

          <a
            href="mailto:contato@saravenancio.com.br"
            className="rounded-full border border-white px-10 py-4 transition hover:bg-white hover:text-black"
          >
            Enviar Email
          </a>

        </div>

      </div>
    </section>
  );
}