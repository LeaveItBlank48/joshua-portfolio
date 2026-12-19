// The "shape" every project must follow.
// Fields ending in "?" are optional: leave them out until you have them.
export type Project = {
  name: string
  description: string
  highlights: string[]
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  image?: string
}

export const projects: Project[] = [
  {
    name: "Lynxloop",
    description:
      "A campus marketplace web application where students can list items, message each other, and arrange trades.",
    highlights: [
      "Designed a MySQL database for listings, messages, favorites, saved searches, and trade requests.",
      "Added user authentication using hashed passwords and sessions.",
      "Implemented buyer and seller messaging connected to marketplace listings.",
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "Docker", "Apache"],
  },
  {
    name: "ElsTracker",
    description:
      "A game character planner that helps users manage character information and gear loadouts.",
    highlights: [
      "Built a React and TypeScript frontend connected to a Node.js and Express backend.",
      "Stored character data in SQLite using Prisma.",
      "Added JWT-based login and styled the interface with Tailwind CSS.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "SQLite",
      "Prisma",
      "JWT",
      "Tailwind CSS",
      "Python",
    ],
  },
  {
    name: "Pinspire",
    description:
      "A Pinterest-style Android application where users upload images, create boards, and save posts.",
    highlights: [
      "Developed the app in Java using Android Studio.",
      "Used SQLite to store user accounts, images, boards, and saved posts.",
      "Created screens for browsing and organizing saved images.",
    ],
    technologies: ["Java", "Android Studio", "SQLite"],
  },
]
