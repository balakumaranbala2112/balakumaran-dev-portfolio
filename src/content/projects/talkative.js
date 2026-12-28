// src/content/projects/talkative.js

export const talkative = {
  slug: "talkative",
  name: "Talkative",
  subtitle:
    "Real-time MERN messenger with Socket.IO WebSockets, Google OAuth 2.0 (GSI), automated room eviction, and Cloudinary storage.",
  description:
    "Talkative is a full-stack real-time messaging application built on Node.js, Express, React, and Socket.IO. It delivers direct messaging, group workspace chats, live typing indicators, media uploads with magic-byte MIME verification, and automated socket room eviction.",
  category: "Real-Time",
  period: "5 Weeks",
  role: "Full-Stack & Real-Time Architect",
  featured: true,
  status: "published",
  stack: [
    "React 19",
    "Socket.IO",
    "Node.js",
    "Express",
    "MongoDB",
    "Google OAuth 2.0",
    "Cloudinary",
    "JWT",
  ],
  coverImage: "/assets/projects/talkative/chat.png",
  screenshots: [
    {
      src: "/assets/projects/talkative/chat.png",
      title: "Direct Chat Workspace",
      caption: "Real-time messaging view with online presence badges, typing indicators, and attachments.",
    },
    {
      src: "/assets/projects/talkative/group-chat.png",
      title: "Group Chat & Member Admin",
      caption: "Multi-user group rooms with admin controls and instant socket room eviction.",
    },
    {
      src: "/assets/projects/talkative/login.png",
      title: "Google OAuth & JWT Login",
      caption: "One-tap Google Sign-In with backend token signature validation.",
    },
    {
      src: "/assets/projects/talkative/profile.png",
      title: "User Profile & Media Upload",
      caption: "Cloudinary profile picture management with magic-byte file type security.",
    },
    {
      src: "/assets/projects/talkative/settings.png",
      title: "Settings & Socket Config",
      caption: "User preferences, notification toggles, and session security management.",
    },
    {
      src: "/assets/projects/talkative/notifications.png",
      title: "Live Notifications & Alerts",
      caption: "Socket-pushed notification system for instant message alerts.",
    },
  ],
  repoUrl: "https://github.com/balakumaranbala2112/talkative",
  liveUrl: "https://talkative-theta.vercel.app",
  architecture: {
    summary:
      "Decoupled React SPA and Express/Socket.IO server architecture with HTTP JWT session sync and WebSocket room event handlers.",
    frontend:
      "React 19 + Vite SPA hosted on Vercel with Axios response interceptors and a custom Socket.IO client hook.",
    backend:
      "Node.js + Express backend hosted on Render running a persistent Socket.IO WebSocket server.",
    database:
      "MongoDB Atlas storing indexed messages, user profiles, and chat room memberships with cursor pagination.",
    auth:
      "Google OAuth 2.0 (GSI) verified via google-auth-library on the backend + custom JWT session tokens.",
    deployment:
      "Vercel SPA frontend, Render Web Service backend, and Cloudinary media storage.",
  },
  challenges: [
    {
      title: "Preventing Post-Removal Room Eavesdropping",
      detail:
        "Implemented a socket room eviction handler that forces all active sockets of a removed user to leave the Socket.IO room immediately upon group removal.",
    },
    {
      title: "Duplicate Message Prevention on Reconnects",
      detail:
        "Added client-side UUID idempotence keys to outbound messages so rapid network reconnects or double clicks never insert duplicate records.",
    },
  ],
  decisions: [
    {
      title: "Magic-Byte Binary Upload Inspection",
      detail:
        "Verified actual binary magic-byte signatures on uploaded media attachments (JPEG, PNG, WebP, PDF) rather than trusting client-supplied MIME headers.",
    },
    {
      title: "Cursor-Based Message Pagination",
      detail:
        "Loaded historical chat messages via timestamp cursors on upward scroll instead of offset pagination to keep queries fast on growing threads.",
    },
  ],
  features: [
    {
      title: "Instant Direct & Group Messaging",
      description:
        "WebSocket transmission for 1-on-1 and group chats with live typing indicators and unread counters.",
    },
    {
      title: "Backend Google OAuth (GSI) Verification",
      description:
        "Verifies Google identity tokens directly on the backend with google-auth-library before issuing JWTs.",
    },
    {
      title: "Automated Socket Room Eviction",
      description:
        "Evicts removed group members from active Socket.IO rooms instantly to block unauthorized traffic.",
    },
    {
      title: "Magic-Byte File Verification",
      description:
        "Inspects binary file headers before uploading attachments to Cloudinary.",
    },
    {
      title: "Cursor-Based Message Pagination",
      description:
        "Smoothly loads older conversation history without re-fetching the entire thread.",
    },
    {
      title: "Axios 401 Security Interceptor",
      description:
        "Automatically traps expired/unauthorized responses, clears local credentials, and tears down active sockets.",
    },
  ],
  learnings: [
    "Managing WebSocket connection lifecycles, room membership guards, and reconnection state.",
    "Validating OAuth 2.0 GSI tokens on a Node.js backend.",
    "Implementing binary magic-byte inspection for safer user media uploads.",
  ],
};
