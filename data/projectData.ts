export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  demoUrl?: string;
  /** Artwork used by the portfolio grid. */
  coverImage: string;
  /** Paths relative to /public, e.g. "/images/foo.png" */
  screenshots: string[];
}

export const projects: Project[] = [
  {
    slug: "app-expo",
    title: "Empluzzed",
    description:
      "A free job discovery platform for 1,000+ users, processing 10K+ records from 14 feeds into 2,000+ active roles. Built validated, deduplicated ingestion with retries and failed-batch replay. Load tests measured p95 search latency below 250 ms at 50 concurrent users.",
    tech: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "AWS", "Docker"],
    githubUrl: "https://github.com/nothenrynguyen/app-expo",
    demoUrl: "https://empluzzed.fyi",
    coverImage: "/images/empluzzed-home-current.png",
    screenshots: [
      "/images/empluzzed-home-current.png",
      "/images/app-expo-2.png",
    ],
  },
  {
    slug: "only-friends",
    title: "Only Friends",
    description:
      "A privacy-first browser tool that reads Instagram data exports locally, compares follower and following lists, and organizes mutuals and mismatches for review or CSV export.",
    tech: ["React", "Vite", "TypeScript", "Vitest"],
    githubUrl: "https://github.com/nothenrynguyen/only-friends",
    coverImage: "/images/project-covers/only-friends.png",
    screenshots: [
      "/images/only-friends-1.png",
      "/images/only-friends-2.png",
    ],
  },
  {
    slug: "signalflow",
    title: "Signal Flow",
    description:
      "A real-time event analytics platform that ingests application events and visualizes live metrics through an interactive dashboard. Events are processed by a FastAPI backend, stored in Postgres, and streamed to a Next.js frontend via WebSockets for instant updates. Built as a lightweight observability system for tracking user activity and event throughput.",
    tech: ["Next.js", "FastAPI", "PostgreSQL", "WebSockets", "TypeScript"],
    githubUrl: "https://github.com/nothenrynguyen/SignalFlow",
    coverImage: "/images/project-covers/signal-flow.png",
    screenshots: [
      "/images/signalflow%20dashboard.png",
      "/images/signalflow%20backend.png",
    ],
  },
  {
    slug: "matchadex",
    title: "Matcha Dex",
    description:
      "A full-stack cafe discovery platform where users can sign in with Google, leave detailed reviews, favorite cafes, and explore locations on an interactive map. Includes an admin moderation dashboard for importing, hiding, restoring, and deleting cafes in production.",
    tech: ["Next.js", "Supabase", "Prisma", "Mapbox", "TypeScript"],
    githubUrl: "https://github.com/nothenrynguyen/matchadex",
    coverImage: "/images/project-covers/matcha-dex.png",
    screenshots: [
      "/images/md1.png",
      "/images/md2.png",
      "/images/md3.png",
    ],
  },
  {
    slug: "stay-in-bloom",
    title: "Stay in Bloom",
    description:
      "A community digital flower garden where users can draw a flower, leave a message, and plant it for everyone to see. Built with React and Vite, backed by Supabase for real-time persistence, and deployed on Vercel.",
    tech: ["React", "Vite", "Supabase", "JavaScript", "CSS"],
    githubUrl: "https://github.com/nothenrynguyen/stay-in-bloom",
    coverImage: "/images/project-covers/stay-in-bloom.png",
    screenshots: [
      "/images/sib1.png",
      "/images/sib2.png",
      "/images/sib3.png",
      "/images/sib4.png",
    ],
  },
];
