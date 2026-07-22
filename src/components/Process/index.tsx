const steps = [
  {
    number: "01",
    title: "Briefing",
    description: "Entendemos seus objetivos, necessidades e estilo de vida."
  },
  {
    number: "02",
    title: "Conceito",
    description: "Criamos a proposta inicial com layout e identidade do projeto."
  },
  {
    number: "03",
    title: "Projeto",
    description: "Desenvolvemos todos os detalhes técnicos e visuais."
  },
  {
    number: "04",
    title: "Execução",
    description: "Acompanhamos a obra para garantir um excelente resultado."
  }
];

export default function Process() {
  return (
    <section className="bg-[#1f1f1f] py-32 text-white">
      <div className="mx-auto max-w-7xl px-8">

        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-neutral-400">
          Processo
        </p>

        <h2 className="mb-20 text-6xl">
          Como trabalhamos
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {steps.map((step) => (

            <div
              key={step.number}
              className="border-l border-[#b9966b] pl-6"
            >

              <span className="text-5xl text-[#b9966b]">
                {step.number}
              </span>

              <h3 className="mt-6 mb-4 text-3xl">
                {step.title}
              </h3>

              <p className="leading-8 text-neutral-300">
                {step.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}