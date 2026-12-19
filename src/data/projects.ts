// One app screenshot. Files live in public/, so "src" starts with "/".
export type Screenshot = {
  src: string
  alt: string // describes the image for screen readers
  caption: string // shown under the enlarged image
}

// The "shape" every project must follow.
// Fields ending in "?" are optional: leave them out until you have them.
export type Project = {
  name: string
  description: string
  highlights: string[]
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  screenshots?: Screenshot[]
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
    screenshots: [
      {
        src: "/pinspire/discover.jpg",
        alt: "Pinspire Discover feed with a daily theme card, category tabs, color filters, and a grid of image pins",
        caption: "Discover feed with Today's Spark and color filters",
      },
      {
        src: "/pinspire/color-dna.jpg",
        alt: "A pin's detail page showing a photo of berries, photo credit, tags, and five Color DNA swatches with hex codes",
        caption: "Pin details with Color DNA swatches",
      },
      {
        src: "/pinspire/color-search.jpg",
        alt: "Search results filtered to blue, showing a grid of blue-toned images",
        caption: "Browsing ideas by color",
      },
      {
        src: "/pinspire/moodboard-studio.jpg",
        alt: "Moodboard Studio collage with two images arranged on a canvas above a color palette strip",
        caption: "Moodboard Studio collage builder",
      },
    ],
  },
]
