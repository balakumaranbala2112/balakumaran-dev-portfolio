// src/content/projects/fraudshield.js

export const fraudshield = {
  slug: "fraudshield",
  name: "FraudShield",
  subtitle:
    "Bank transaction monitoring system flagging fraudulent activity in real time using XGBoost and a MERN analyst dashboard.",
  description:
    "FraudShield introduces a three-tier severity flag system powered by an XGBoost model trained on transaction behavior patterns. Suspicious transactions are scored through a Python Flask API, and analysts review flagged cases on a MERN dashboard.",
  category: "AI & ML",
  period: "6 Weeks",
  role: "Full-Stack ML Engineer",
  featured: true,
  status: "published",
  stack: [
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "Python",
    "Flask",
    "XGBoost",
    "Scikit-Learn",
    "JWT",
  ],
  coverImage:
    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
  screenshots: [
    {
      src: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
      title: "Risk Overview",
      caption: "Analyst dashboard showing high-risk flagged transactions.",
    },
    {
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      title: "Feature Explanation",
      caption: "Detailed ML decision factors for suspicious transactions.",
    },
  ],
  repoUrl: "https://github.com/balakumaranbala2112/bankguard-fraud-detection",
  liveUrl: null,
  architecture: {
    summary:
      "Microservice architecture pairing a Python Flask ML inference service with a MERN web application and analyst audit trail.",
    frontend: "React dashboard with interactive data tables and risk severity badges.",
    backend: "Node.js Express API communicating asynchronously with a Flask ML microservice.",
    database: "MongoDB storing historical transaction logs and analyst review decisions.",
    auth: "JWT bearer tokens for role-based analyst sessions.",
    deployment: "Containerized Docker microservices.",
  },
  challenges: [
    {
      title: "Severe Class Imbalance in Transaction Data",
      detail:
        "Applied SMOTE oversampling during training and evaluated the model with F1-score instead of raw accuracy to avoid missing rare fraud cases.",
    },
  ],
  decisions: [
    {
      title: "Three-Tier Severity Classification",
      detail:
        "Replaced binary allow/block decisions with Safe, Review, and Block tiers accompanied by model confidence scores so analysts can triage borderline cases.",
    },
  ],
  features: [
    {
      title: "Three-Tier Severity Flags",
      description:
        "Classifies transactions into Safe, Review, or Block with confidence scores.",
    },
    {
      title: "XGBoost Inference Engine",
      description:
        "Evaluates 20+ transaction parameters via a dedicated Python Flask REST API.",
    },
    {
      title: "Analyst Audit Dashboard",
      description:
        "React interface displaying flagged transactions alongside key feature explanations.",
    },
  ],
  learnings: [
    "Handling imbalanced financial datasets using SMOTE and F1-score optimization.",
    "Integrating Python Flask ML microservices with Node.js backends.",
  ],
};
