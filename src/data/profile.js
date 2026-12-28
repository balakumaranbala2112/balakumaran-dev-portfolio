// src/data/profile.js
// Verified personal profile, contact, and background data.

export const PROFILE = {
  name: "Balakumaran K",
  shortName: "Balakumaran",
  role: "Full-Stack MERN Engineer",
  headline: "Full-Stack Engineer building reliable web applications & real-time systems.",
  bio: "Computer Science graduate from Ariyalur, Tamil Nadu, focused on React, Node.js, Express, MongoDB, and WebSocket architectures. I care about clean API contracts, predictable state, and interfaces that stay fast.",
  availability: {
    status: "Open to Full-Time Roles",
    isAvailable: true,
    note: "Available for Full-Stack & Backend engineering roles.",
  },
  location: "Ariyalur / Chennai, Tamil Nadu, India",
  responseTime: "Within 24 hours",
  email: "bkumaran2112@gmail.com",
  phone: "+91 9597437868",
  githubUsername: "balakumaranbala2112",
  website: "https://balakumaran-k.web.app/",
  resume: {
    pdfPath: "/resume.pdf",
    driveUrl:
      "https://drive.google.com/file/d/1YeUtpNiEF3ctlVVGi9yn1ku6a8AhxIvN/view?usp=drive_link",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@balakumaranbala2112",
      url: "https://github.com/balakumaranbala2112",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "balakumaran2112",
      url: "https://linkedin.com/in/balakumaran2112",
    },
    {
      id: "email",
      label: "Email",
      handle: "bkumaran2112@gmail.com",
      url: "mailto:bkumaran2112@gmail.com",
    },
  ],
  education: [
    {
      period: "2021 — 2025",
      degree: "B.E. Computer Science & Engineering",
      institution: "University College of Engineering, Ariyalur (Anna University)",
      details:
        "Focused on Data Structures, Database Management Systems, Computer Networks, and Full-Stack Web Engineering.",
    },
  ],
  interests: [
    {
      title: "API & System Design",
      description:
        "Designing idempotent REST endpoints, RBAC middleware, and clean MongoDB indexing strategies.",
    },
    {
      title: "Real-Time Communication",
      description:
        "Building low-latency WebSocket rooms with Socket.IO, presence tracking, and clean connection lifecycles.",
    },
    {
      title: "Frontend Architecture",
      description:
        "Structuring React applications with predictable state, accessible markup, and minimal bundle overhead.",
    },
  ],
};
