import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=80",
];

export default function Gallery() {
  return (
    <section className="bg-[#111111] py-40">

      <div className="mx-auto mb-20 max-w-7xl px-8">

        <p className="uppercase tracking-[.4em] text-[var(--color-primary)]">
          Galeria
        </p>

        <h2 className="mt-5 max-w-3xl text-6xl leading-tight text-white">
          Cada detalhe foi pensado
          para despertar sensações.
        </h2>

      </div>

      <div className="grid grid-cols-2 gap-3 px-3 lg:grid-cols-4">

        {images.map((image, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 0.97 }}
            transition={{ duration: .4 }}
            className="overflow-hidden rounded-3xl"
          >

            <img
              src={image}
              alt=""
              className="h-[650px] w-full object-cover transition duration-700 hover:scale-110"
            />

          </motion.div>

        ))}

      </div>

    </section>
  );
}