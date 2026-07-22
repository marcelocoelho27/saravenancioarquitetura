const stats = [
  {
    number: "+30",
    title: "Projetos Desenvolvidos",
  },
  {
    number: "+25",
    title: "Clientes Atendidos",
  },
  {
    number: "3+",
    title: "Anos de Experiência",
  },
  {
    number: "100%",
    title: "Projetos Personalizados",
  },
];

export default function Stats() {
  return (
    <section className="relative z-20 -mt-12 px-4 md:-mt-16">
      <div className="mx-auto max-w-6xl">
        <div
          className="
            grid
            grid-cols-2
            overflow-hidden
            rounded-[32px]
            bg-white
            shadow-2xl
            md:grid-cols-4
          "
        >
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="
                flex
                flex-col
                items-center
                justify-center
                border-neutral-200
                p-6
                text-center
                md:border-r
                md:p-8
                last:border-r-0
              "
            >
              <h3
                className="
                  text-3xl
                  font-serif
                  text-[var(--color-primary)]
                  md:text-5xl
                "
              >
                {stat.number}
              </h3>

              <p
                className="
                  mt-4
                  max-w-[120px]
                  text-[10px]
                  uppercase
                  leading-5
                  tracking-[0.25em]
                  text-neutral-500
                  md:max-w-none
                  md:text-sm
                "
              >
                {stat.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}