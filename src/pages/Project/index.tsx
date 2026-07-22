import { useParams } from "react-router-dom";
import { projects } from "../../Data/projects";
import PageTransition from "../../components/Pagetransition";
import Cursor from "../../components/Cursor"; 

export default function Project() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="flex h-screen items-center justify-center text-3xl">
        Projeto não encontrado.
      </div>
    );
  }

  return (
  <PageTransition>
   <Cursor /> 
   <main className="bg-[#faf8f5]">

      <section className="relative h-[90vh]">

        <img
          src={project.cover}
          className="h-full w-full object-cover"
          alt=""
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute bottom-20 left-20 text-white">

          <p className="uppercase tracking-[.3em]">
            {project.category}
          </p>

          <h1 className="mt-4 text-7xl">
            {project.title}
          </h1>

          <p className="mt-6">
            {project.city} • {project.area}
          </p>

        </div>

      </section>

      <section className="mx-auto max-w-6xl py-32 px-8">

        <p className="max-w-3xl text-xl leading-10 text-neutral-600">
          {project.description}
        </p>

      </section>

      <section className="grid gap-4 px-4 pb-24 lg:grid-cols-2">

        {project.images.map((image) => (

          <img
            key={image}
            src={image}
            className="rounded-3xl"
            alt=""
          />

        ))}

      </section>

    </main>
  </PageTransition> 
  );
}