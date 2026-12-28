// src/content/projects/securenotes.js

export const securenotes = {
  slug: "securenotes",
  name: "SecureNotes",
  subtitle:
    "Full-stack private notes application with JWT authentication, Bcrypt encryption, and protected REST routes.",
  description:
    "SecureNotes provides users with a private notebook for storing thoughts, code snippets, and task lists backed by JWT authentication and protected Express endpoints.",
  category: "Full-Stack",
  period: "3 Weeks",
  role: "Full-Stack Developer",
  featured: false,
  status: "published",
  stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Bcrypt"],
  coverImage:
    "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80",
  screenshots: [
    {
      src: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80",
      title: "Note Editor",
      caption: "Clean note editor and search view.",
    },
  ],
  repoUrl: "https://github.com/balakumaranbala2112/securenotes",
  liveUrl: null,
  architecture: {
    summary: "MERN architecture with protected Express REST routes and JWT middleware.",
    frontend: "React SPA with client-side search filtering.",
    backend: "Node.js + Express REST API.",
    database: "MongoDB Atlas.",
    auth: "JWT + Bcrypt password hashing.",
    deployment: "Vercel.",
  },
  challenges: [
    {
      title: "Auth State Persistence Across Reloads",
      detail:
        "Validated stored tokens on app initialization and attached automatic Authorization headers to protected API requests.",
    },
  ],
  decisions: [
    {
      title: "Protected Route Middleware",
      detail:
        "Isolated user note ownership checks inside Express auth middleware so every query is scoped to the authenticated user ID.",
    },
  ],
  features: [
    {
      title: "JWT Authentication Lifecycle",
      description: "Signup, login, and protected note endpoints with Bcrypt password hashing.",
    },
    {
      title: "Fast Client-Side Search",
      description: "Instant filtering across note titles and bodies.",
    },
  ],
  learnings: [
    "Implementing end-to-end JWT authentication and protected React routes.",
  ],
};
