// src/content/projects/campusconnect.js

export const campusconnect = {
  slug: "campusconnect",
  name: "CampusConnect",
  subtitle:
    "Real-time collaborative platform where college students share resources and clear doubts in subject-specific rooms.",
  description:
    "CampusConnect organizes academic help into subject rooms — DSA, Web Dev, OS, DBMS, and more. Students post doubts, upvote helpful answers, and share screenshot attachments in real time.",
  category: "EdTech",
  period: "5 Weeks",
  role: "Full-Stack Engineer",
  featured: false,
  status: "published",
  stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "Cloudinary"],
  coverImage:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
  screenshots: [
    {
      src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      title: "Subject Rooms",
      caption: "Students browsing subject discussion boards.",
    },
  ],
  repoUrl: "https://github.com/balakumaranbala2112/campusconnect",
  liveUrl: null,
  architecture: {
    summary: "MERN application with Socket.IO real-time room broadcasts per subject.",
    frontend: "React SPA with subject filter state and Context API.",
    backend: "Node.js Express REST API + Socket.IO server.",
    database: "MongoDB Atlas collections for users, posts, and comments.",
    auth: "JWT token authentication.",
    deployment: "Vercel frontend & Render backend.",
  },
  challenges: [
    {
      title: "Dynamic Subject Room Subscriptions",
      detail:
        "Configured Socket.IO room joins and leaves keyed by subject slug so updates broadcast only to active room participants.",
    },
  ],
  decisions: [
    {
      title: "Subject-Scoped Channels",
      detail:
        "Separated academic discussions into dedicated subject rooms with upvoting instead of a single chronological feed.",
    },
  ],
  features: [
    {
      title: "Subject Rooms",
      description: "Dedicated channels for DSA, Web Dev, OS, DBMS, and related coursework.",
    },
    {
      title: "Real-Time Doubt Updates",
      description: "Instant post and answer updates via Socket.IO.",
    },
    {
      title: "Cloudinary Screenshot Sharing",
      description: "Attach code or diagram screenshots directly inside doubt threads.",
    },
  ],
  learnings: [
    "Implementing Socket.IO room management and scoped broadcasts.",
  ],
};
