// src/data/skills.js
// Categorized technical capabilities (no fabricated proficiency percentages).

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    summary: "Component systems, client state, and accessible responsive interfaces.",
    items: [
      "React 19",
      "JavaScript (ES2023+)",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Redux",
      "Tailwind CSS",
      "Framer Motion",
      "HTML5 & CSS3",
      "Vite",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary: "RESTful services, real-time WebSockets, and authentication flows.",
    items: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "REST API Design",
      "JWT & OAuth 2.0",
      "Python & Flask",
      "Swagger / OpenAPI",
      "Razorpay Webhooks",
    ],
  },
  {
    id: "database",
    title: "Databases & Storage",
    summary: "Schema design, compound indexing, and cloud media pipelines.",
    items: [
      "MongoDB",
      "Mongoose ODM",
      "MySQL",
      "Cloudinary",
      "Multer",
    ],
  },
  {
    id: "tooling",
    title: "Tooling & Deployment",
    summary: "Version control, CI/CD, containerization, and cloud hosting.",
    items: [
      "Git & GitHub",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Render",
      "Firebase Hosting",
      "Postman",
      "ESLint",
    ],
  },
];
