import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../Data/projects";
import { Link } from "react-router-dom";

export default function Projects() {
  return (
    <section
      id="projetos"
      className="bg-[#faf8f5] py-36"
    >
      <div className="mx-auto max-w-7xl px-8">

        <div className="mb-24">

          <span className="uppercase tracking-[0.35em] text-sm text-neutral-500">
            Portfólio
          </span>

          <h2 className="mt-4 max-w-3xl text-6xl leading-tight">
            Projetos que unem
            estética, conforto e funcionalidade.
          </h2>

        </div>

        <div className="space-y-32">

          {projects.map((project, index) => (

           <Link to={`/projeto/${project.id}`}>
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: .8 }}
              className={`grid items-center gap-16 lg:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${
                index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >

              <div className="overflow-hidden rounded-[36px]">

                <img
                  src={project.cover}
                  alt={project.title}
                  className="h-[650px] w-full object-cover transition duration-700 hover:scale-105"
                />

              </div>

              <div>

                <p className="uppercase tracking-[0.3em] text-sm text-[#c5a37b]">
                  {project.category}
                </p>

                <h3 className="mt-5 text-6xl leading-tight">
                  {project.title}
                </h3>

                <p className="mt-8 max-w-lg text-lg leading-9 text-neutral-600">
                  Um projeto pensado para oferecer conforto,
                  sofisticação e uma experiência única, respeitando
                  a identidade de cada cliente.
                </p>

                <div className="mt-10 flex items-center gap-10">

                  <div>
                    <small className="uppercase text-neutral-500">
                      Cidade
                    </small>

                    <p className="mt-2 text-lg">
                      {project.city}
                    </p>
                  </div>

                  <div>
                    <small className="uppercase text-neutral-500">
                      Área
                    </small>

                    <p className="mt-2 text-lg">
                     {project.area}
                    </p>
                  </div>

                </div>

                 <div className="mt-12 flex items-center gap-3 rounded-full border border-neutral-300 px-8 py-4 transition hover:bg-black hover:text-white">

                  Ver Projeto

                  <ArrowUpRight size={20} />

                 </div>

              </div>

             </motion.article>
            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}