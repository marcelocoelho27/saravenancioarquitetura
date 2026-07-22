import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Projetos Residenciais",
    description:
      "Casas planejadas para refletir o estilo de vida dos moradores, unindo funcionalidade, conforto e sofisticação.",
  },
  {
    number: "02",
    title: "Arquitetura de Interiores",
    description:
      "Ambientes personalizados com foco na estética, iluminação, materiais e aproveitamento inteligente dos espaços.",
  },
  {
    number: "03",
    title: "Projetos Comerciais",
    description:
      "Espaços comerciais que fortalecem a identidade da marca e proporcionam uma excelente experiência aos clientes.",
  },
  {
    number: "04",
    title: "Consultoria",
    description:
      "Orientação especializada para reformas, escolha de materiais, decoração e definição do conceito do projeto.",
  },
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="bg-[#f6f3ef] py-32"
    >
      <div className="mx-auto max-w-7xl px-8">

        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-neutral-500">
          Serviços
        </p>

        <h2 className="mb-20 text-6xl">
          O que fazemos
        </h2>

        <div className="grid gap-8 md:grid-cols-2">

          {services.map((service) => (

            <div
              key={service.number}
              className="rounded-3xl border border-neutral-200 bg-white p-10 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="mb-8 flex items-center justify-between">

                <span className="text-5xl font-light text-[#c5a37b]">
                  {service.number}
                </span>

                <ArrowUpRight size={26} />

              </div>

              <h3 className="mb-6 text-3xl">
                {service.title}
              </h3>

              <p className="leading-8 text-neutral-600">
                {service.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}