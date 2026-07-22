import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="bg-[#faf8f5] py-40">

      <div className="mx-auto grid max-w-7xl items-center gap-24 px-8 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >

          <img
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80"
            alt=""
            className="h-[760px] w-full rounded-[40px] object-cover"
          />

        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >

          <span className="uppercase tracking-[.4em] text-[var(--color-primary)]">
            Nosso Método
          </span>

          <h2 className="mt-6 text-6xl leading-tight">
            Arquitetura feita
            para durar décadas.
          </h2>

          <p className="mt-10 text-lg leading-9 text-neutral-600">
            Cada projeto nasce da união entre estética,
            funcionalidade e personalidade. Nossa missão
            é criar espaços que façam sentido hoje e
            continuem encantando por muitos anos.
          </p>

          <div className="mt-14 grid grid-cols-2 gap-10">

            <div>
              <h3 className="text-5xl text-[var(--color-primary)]">
                +120
              </h3>

              <p className="mt-3 text-neutral-600">
                Projetos entregues
              </p>
            </div>

            <div>
              <h3 className="text-5xl text-[var(--color-primary)]">
                8+
              </h3>

              <p className="mt-3 text-neutral-600">
                Anos de experiência
              </p>
            </div>

            <div>
              <h3 className="text-5xl text-[var(--color-primary)]">
                100%
              </h3>

              <p className="mt-3 text-neutral-600">
                Projetos exclusivos
              </p>
            </div>

            <div>
              <h3 className="text-5xl text-[var(--color-primary)]">
                ★★★★★
              </h3>

              <p className="mt-3 text-neutral-600">
                Avaliação dos clientes
              </p>
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}