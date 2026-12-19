import type { Project } from "../data/projects"

// Props are the inputs a component receives, like a function's parameters.
type ProjectCardProps = {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col rounded-xl border border-[#284157] bg-[#14263B] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#46D9C0] hover:shadow-lg hover:shadow-[#46D9C0]/10">
      <p className="mb-2 text-sm text-[#46D9C0]">
        Featured Project
      </p>

      <h3 className="mb-3 text-2xl font-semibold">
        {project.name}
      </h3>

      <p className="mb-5 text-[#BDCFDD]">
        {project.description}
      </p>

      <ul className="mb-6 space-y-2 text-sm text-[#BDCFDD]">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2">
            <span className="text-[#46D9C0]">▹</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      {/* mt-auto pushes badges and links to the bottom of the card */}
      <div className="mt-auto flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-[#1D364C] px-2.5 py-1 text-xs text-[#8FE8D8]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links only appear once a URL is added in projects.ts */}
      {(project.githubUrl || project.liveUrl) && (
        <div className="mt-5 flex gap-5 text-sm font-semibold">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#46D9C0] hover:text-[#78EBD8]"
            >
              GitHub →
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#46D9C0] hover:text-[#78EBD8]"
            >
              Live Demo →
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export default ProjectCard
