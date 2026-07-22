export default function Marquee() {
  return (
    <section className="overflow-hidden border-y border-neutral-200 bg-white py-8">

      <div className="flex w-max animate-[marquee_35s_linear_infinite] gap-16 whitespace-nowrap text-5xl text-[var(--color-primary)]">

        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-16">

            <span>ARQUITETURA</span>

            <span className="text-neutral-300">•</span>

            <span>INTERIORES</span>

            <span className="text-neutral-300">•</span>

            <span>DESIGN</span>

            <span className="text-neutral-300">•</span>

            <span>EXPERIÊNCIAS</span>

            <span className="text-neutral-300">•</span>

          </div>
        ))}

      </div>

    </section>
  );
}