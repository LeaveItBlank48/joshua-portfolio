import { Link } from "react-router"
import { projects } from "../data/projects"
import ProjectCard from "../components/ProjectCard"

function Projects() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <Link
        to="/"
        className="mb-10 inline-block text-sm text-[#94AFC4] transition hover:text-[#46D9C0]"
      >
        ← Back to Home
      </Link>

      <p className="mb-3 text-[#46D9C0]">
        Projects
      </p>

      <h1 className="mb-6 text-4xl font-bold sm:text-5xl">
        Things I've Built
      </h1>

      <p className="mb-12 max-w-2xl text-lg text-[#BDCFDD]">
        Web, full-stack, and Android applications I've developed,
        with the technologies I used and what I worked on.
      </p>

      {/* Same card component as the homepage, reused here */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </main>
  )
}

export default Projects
