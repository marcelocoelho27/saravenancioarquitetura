import { motion } from "framer-motion";

export default function Quote() {
  return (
    <section className="bg-[#1a1a1a] py-40 text-white overflow-hidden">
      <div className="mx-auto max-w-5xl px-8 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 uppercase tracking-[0.4em] text-[var(--color-primary)]"
        >
          Nossa Filosofia
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-5xl leading-[1.3] md:text-7xl"
        >
          A arquitetura não é apenas
          <br />
          sobre construir espaços.
          <br />
          É sobre criar memórias,
          <br />
          sensações e histórias.
        </motion.h2>

      </div>
    </section>
  );
}