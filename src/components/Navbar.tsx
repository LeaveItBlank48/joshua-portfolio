import { Link, NavLink } from "react-router"
import { links } from "../data/links"

// Section links start with "/" so they also work from the Projects page:
// "/#about" means "go to the homepage, then scroll to the #about section".
function Navbar() {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link to="/" className="text-2xl font-bold text-[#46D9C0]">
        JV.
      </Link>

      <div className="flex flex-wrap items-center gap-4 text-sm sm:gap-8">
        <a href="/#about" className="hover:text-[#46D9C0]">
          About
        </a>
        <a href="/#skills" className="hover:text-[#46D9C0]">
          Skills
        </a>

        {/* NavLink knows when its page is open, so we can highlight it */}
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "text-[#46D9C0]" : "hover:text-[#46D9C0]"
          }
        >
          Projects
        </NavLink>

        <a href="/#contact" className="text-[#46D9C0]">
          Contact
        </a>

        {/* External link: opens GitHub in a new tab.
            Hidden on phones (no room); shown from "sm" (640px) up. */}
        <a
          href={links.github}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-md border sm:inline-block border-[#46D9C0] px-3 py-1.5 text-[#46D9C0] transition hover:bg-[#46D9C0]/10"
        >
          GitHub
        </a>
      </div>
    </nav>
  )
}

export default Navbar
