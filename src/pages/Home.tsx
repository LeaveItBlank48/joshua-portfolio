import { Link } from "react-router"
import { projects } from "../data/projects"
import { links } from "../data/links"
import ProjectCard from "../components/ProjectCard"

const programmingLanguages = [
  "PHP",
  "SQL",
  "C++",
  "Python",
  "Java",
  "JavaScript",
  "TypeScript",
]

const frameworksAndDatabases = [
  "React",
  "Node.js",
  "Express",
  "MySQL",
  "SQLite",
  "Prisma",
  "Tailwind CSS",
]

const developerTools = [
  "Android Studio",
  "Docker",
  "Apache",
  "phpMyAdmin",
  "Git",
  "VS Code",
  "Jupyter Notebook",
]

function Home() {
  return (
    <main>

      {/* Hero Section */}
      <section className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-6 py-20">

        <p className="mb-5 text-[#46D9C0]">
          Hi, my name is
        </p>

        <h1 className="mb-3 text-5xl font-bold tracking-tight sm:text-7xl">
          Joshua Vu.
        </h1>

        <h2 className="mb-6 text-3xl font-bold text-[#94AFC4] sm:text-5xl">
          Aspiring Software Engineer.
        </h2>

        <p className="max-w-2xl text-lg leading-relaxed text-[#BDCFDD]">
          I'm a Computer Science student at the University of
          Colorado Denver, graduating in December 2026.
          I enjoy building practical software, working with
          databases, and solving problems through code.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-md bg-[#46D9C0] px-6 py-3 font-semibold text-[#0B1728] transition hover:bg-[#78EBD8]"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="rounded-md border border-[#486073] px-6 py-3 font-semibold transition hover:border-[#46D9C0]"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="mx-auto max-w-5xl scroll-mt-10 px-6 py-24">

        <h2 className="mb-8 text-3xl font-bold">
          <span className="mr-3 text-[#46D9C0]">01.</span>
          About Me
        </h2>

        <div className="grid gap-10 md:grid-cols-2">

          <div className="space-y-5 text-lg leading-relaxed text-[#BDCFDD]">
            <p>
              Hello! I'm Joshua, a Computer Science student at
              the University of Colorado Denver pursuing a
              Bachelor of Arts degree.
            </p>

            <p>
              I enjoy developing software that combines
              user-friendly interfaces with reliable backend
              functionality.
            </p>

            <p>
              Through my projects, I've gained hands-on experience
              building web applications, working with relational
              databases, and developing Android applications.
            </p>

            <p>
              I'm interested in opportunities where I can
              contribute to meaningful software projects
              and continue growing as an engineer.
            </p>
          </div>

          <div className="h-fit rounded-xl border border-[#284157] bg-[#14263B] p-8">
            <div className="mb-4 text-3xl text-[#46D9C0]">
              🎓
            </div>

            <h3 className="mb-3 text-xl font-semibold">
              University of Colorado Denver
            </h3>

            <p className="mb-3 text-[#BDCFDD]">
              Bachelor of Arts in Computer Science
            </p>

            <p className="text-sm text-[#46D9C0]">
              Expected Graduation: December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="mx-auto max-w-5xl scroll-mt-10 px-6 py-24">

        <h2 className="mb-4 text-3xl font-bold">
          <span className="mr-3 text-[#46D9C0]">02.</span>
          Technical Skills
        </h2>

        <p className="mb-10 max-w-2xl text-[#BDCFDD]">
          Technologies and development tools I've worked with
          through coursework and software projects.
        </p>

        <div className="grid gap-6 md:grid-cols-2">

          {/* Languages */}
          <div className="rounded-xl border border-[#284157] bg-[#14263B] p-7 transition hover:border-[#46D9C0]">

            <h3 className="mb-5 text-xl font-semibold">
              Programming Languages
            </h3>

            <div className="flex flex-wrap gap-3">
              {programmingLanguages.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-[#1D364C] px-3 py-2 text-sm text-[#8FE8D8]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks and Databases */}
          <div className="rounded-xl border border-[#284157] bg-[#14263B] p-7 transition hover:border-[#46D9C0]">

            <h3 className="mb-5 text-xl font-semibold">
              Frameworks & Databases
            </h3>

            <div className="flex flex-wrap gap-3">
              {frameworksAndDatabases.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-[#1D364C] px-3 py-2 text-sm text-[#8FE8D8]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="rounded-xl border border-[#284157] bg-[#14263B] p-7 transition hover:border-[#46D9C0] md:col-span-2">

            <h3 className="mb-5 text-xl font-semibold">
              Developer Tools
            </h3>

            <div className="flex flex-wrap gap-3">
              {developerTools.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-[#1D364C] px-3 py-2 text-sm text-[#8FE8D8]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="mx-auto max-w-5xl scroll-mt-10 px-6 py-24">

        <h2 className="mb-8 text-3xl font-bold">
          <span className="mr-3 text-[#46D9C0]">03.</span>
          Featured Projects
        </h2>

        <p className="mb-8 text-[#BDCFDD]">
          A selection of software applications I've developed.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/projects"
            className="inline-block rounded-md border border-[#46D9C0] px-6 py-3 font-semibold text-[#46D9C0] transition hover:bg-[#46D9C0]/10"
          >
            View All Projects →
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl scroll-mt-10 px-6 py-24 text-center">

        <p className="mb-3 text-[#46D9C0]">
          04. What's Next?
        </p>

        <h2 className="mb-6 text-4xl font-bold">
          Get In Touch
        </h2>

        <p className="mx-auto max-w-xl text-[#BDCFDD]">
          I'm interested in software engineering opportunities,
          collaborating with developers, and building new projects.
        </p>

        <a
          href={links.github}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block rounded-md bg-[#46D9C0] px-6 py-3 font-semibold text-[#0B1728] transition hover:bg-[#78EBD8]"
        >
          View My GitHub →
        </a>

      </section>

    </main>
  )
}

export default Home
