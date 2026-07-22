import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Juliana e Rodrigo",
    text: "A Sara conseguiu transformar nosso apartamento em um espaço acolhedor, sofisticado e extremamente funcional.",
  },
  {
    name: "Fernanda Costa",
    text: "Todo o processo foi impecável. Desde o primeiro atendimento até a entrega final, tudo foi pensado nos mínimos detalhes.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#111111] py-36 text-white">
      <div className="mx-auto max-w-7xl px-8">

        <p className="uppercase tracking-[.4em] text-[var(--color-primary)]">
          Depoimentos
        </p>

        <h2 className="mt-5 mb-20 text-6xl">
          O que nossos clientes dizem.
        </h2>

        <div className="grid gap-10 lg:grid-cols-2">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * .2 }}
              viewport={{ once: true }}
              className="rounded-[32px] border border-white/10 p-10"
            >
              <p className="text-2xl leading-10 text-neutral-300">
                "{item.text}"
              </p>

              <p className="mt-8 text-[var(--color-primary)]">
                — {item.name}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}