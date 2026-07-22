import "./Hero.css";
import { motion } from "framer-motion";
import cozinha from "../../assets/images/cozinha hero.png";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden md:h-screen">

      <img
        src={cozinha}
        alt="Projeto de interiores"
        className="
          hero-image
          absolute
          inset-0
          h-full
          w-full
          object-cover
          object-top
          md:object-center
        "
      />

      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 flex h-full items-start pt-28 md:items-center md:pt-0">
        <div className="mx-auto w-full max-w-7xl px-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="gold-line mb-8"
          />

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="
              hero-title
              max-w-[320px]
              text-4xl
              leading-[1]
              text-white
              sm:text-5xl
              md:max-w-5xl
              md:text-7xl
              lg:text-8xl
            "
          >
            Projetando espaços
            <br />
            que inspiram
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="
              mt-8
              max-w-[280px]
              text-base
              leading-8
              text-white/80
              md:max-w-xl
              md:text-lg
            "
          >
            Arquitetura contemporânea pensada para criar
            ambientes sofisticados, funcionais e atemporais.
          </motion.p>
        </div>
      </div>

      <div className="scroll-indicator absolute bottom-24 left-1/2 -translate-x-1/2 text-3xl text-white">
        ↓
      </div>
    </section>
  );
}