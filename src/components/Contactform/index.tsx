export default function ContactForm() {
  return (
    <section className="bg-[#faf8f5] py-36">
      <div className="mx-auto grid max-w-7xl gap-20 px-8 lg:grid-cols-2">

        <div>

          <p className="uppercase tracking-[.4em] text-[var(--color-primary)]">
            Briefing
          </p>

          <h2 className="mt-5 text-6xl leading-tight">
            Vamos entender
            seu projeto.
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-9 text-neutral-600">
            Preencha algumas informações para que possamos entender melhor
            suas necessidades e entrar em contato.
          </p>

        </div>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Seu nome"
            className="w-full rounded-2xl border border-neutral-300 p-5 outline-none"
          />

          <input
            type="text"
            placeholder="WhatsApp"
            className="w-full rounded-2xl border border-neutral-300 p-5 outline-none"
          />

          <select className="w-full rounded-2xl border border-neutral-300 p-5 outline-none">
            <option>Tipo de projeto</option>
            <option>Residencial</option>
            <option>Interiores</option>
            <option>Comercial</option>
          </select>

          <select className="w-full rounded-2xl border border-neutral-300 p-5 outline-none">
            <option>Área aproximada</option>
            <option>Até 80m²</option>
            <option>80m² - 150m²</option>
            <option>150m² - 300m²</option>
            <option>Acima de 300m²</option>
          </select>

          <textarea
            rows={5}
            placeholder="Conte um pouco sobre seu projeto..."
            className="w-full rounded-2xl border border-neutral-300 p-5 outline-none"
          />

          <button
            className="rounded-full bg-[var(--color-primary)] px-10 py-5 text-white transition hover:scale-105"
          >
            Enviar Briefing
          </button>

        </form>

      </div>
    </section>
  );
}