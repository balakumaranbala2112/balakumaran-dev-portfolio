// src/content/projects/marketflow.js

export const marketflow = {
  slug: "marketflow",
  name: "MarketFlow",
  subtitle:
    "Enterprise MERN e-commerce platform with RBAC admin dashboard, Razorpay verification, and database-persisted carts.",
  description:
    "MarketFlow is a full-featured MERN e-commerce application providing customers with a responsive shopping flow and equipping store administrators with an analytics dashboard to manage catalog items, coupons, order fulfillments, and user access.",
  category: "Full-Stack",
  period: "6 Weeks",
  role: "Full-Stack Architect",
  featured: true,
  status: "published",
  stack: [
    "React 19",
    "Node.js",
    "Express 5",
    "MongoDB",
    "TanStack Query",
    "Zustand",
    "Tailwind CSS",
    "Razorpay",
    "Cloudinary",
  ],
  coverImage: "/assets/projects/marketflow/home.png",
  screenshots: [
    {
      src: "/assets/projects/marketflow/home.png",
      title: "Storefront Home Page",
      caption: "Responsive hero banner, flash deals, and featured collection categories.",
    },
    {
      src: "/assets/projects/marketflow/products.png",
      title: "Product Catalog",
      caption: "Multi-filter, search, and paginated product grid with stock badges.",
    },
    {
      src: "/assets/projects/marketflow/cart.png",
      title: "Shopping Cart & Coupon",
      caption: "Real-time discount calculation and database-persisted cart state.",
    },
    {
      src: "/assets/projects/marketflow/checkout.png",
      title: "Secure Checkout",
      caption: "Razorpay payment integration with Cash on Delivery options.",
    },
    {
      src: "/assets/projects/marketflow/admin-dashboard.png",
      title: "Admin Analytics",
      caption: "Recharts sales breakdown, stock counters, and system metrics.",
    },
    {
      src: "/assets/projects/marketflow/orders.png",
      title: "Fulfillment & Orders",
      caption: "Order status workflow with automatic stock restoration on cancellation.",
    },
    {
      src: "/assets/projects/marketflow/login.png",
      title: "Auth Portal",
      caption: "Secure JWT login with password reset token workflow.",
    },
  ],
  repoUrl: "https://github.com/balakumaranbala2112/marketflow-mern-ecommerce",
  liveUrl: null,
  architecture: {
    summary:
      "Tiered MERN architecture with TanStack Query server-state caching, Zustand auth store, and an Express 5 REST API backed by indexed MongoDB models.",
    frontend:
      "React 19 + Vite, Tailwind CSS, Zustand, TanStack Query, React Hook Form, Recharts.",
    backend:
      "Node.js + Express 5 REST API with rate limiting, Helmet headers, Mongo Sanitize, Winston logging, and Swagger docs.",
    database:
      "MongoDB Atlas with compound indexes on product categories, brands, price ranges, and text search.",
    auth:
      "Role-Based Access Control (RBAC) via JWT sessions, Bcrypt hashing, and Nodemailer reset tokens.",
    deployment:
      "Vercel SPA frontend, Render API service, MongoDB Atlas, and Cloudinary media storage.",
  },
  challenges: [
    {
      title: "Cross-Device Cart & Stock Synchronization",
      detail:
        "Persisted shopping cart state directly in MongoDB mapped to authenticated user sessions, enforcing server-side stock checks during cart insertion and checkout.",
    },
    {
      title: "Payment Webhook Verification",
      detail:
        "Implemented raw-body HMAC SHA256 signature verification on Razorpay payment webhooks before confirming order transitions to prevent spoofing or double-spend exploits.",
    },
  ],
  decisions: [
    {
      title: "Immutable Order Snapshots",
      detail:
        "Froze line-item prices, titles, and tax calculations inside each order document at checkout so future catalog edits never alter historical customer receipts.",
    },
    {
      title: "TanStack Query + Zustand Split",
      detail:
        "Separated server-cached catalog/order state (TanStack Query) from lightweight client session state (Zustand) to keep invalidation predictable.",
    },
  ],
  features: [
    {
      title: "RBAC Authentication & Security",
      description:
        "Signup/login flows using Bcrypt hashing, JWT sessions, and time-limited password reset tokens via Nodemailer.",
    },
    {
      title: "Indexed Catalog Search & Filters",
      description:
        "Instant search, price range filtering, brand selectors, sorting, and paginated product grids.",
    },
    {
      title: "Persistent DB Cart & Coupon Engine",
      description:
        "Database-backed shopping carts synced across devices with discount code and minimum order validation.",
    },
    {
      title: "Razorpay & COD Payment Verification",
      description:
        "Strict signature verification for online payments with automatic stock deduction and retry handling.",
    },
    {
      title: "Admin Analytics & Inventory",
      description:
        "Sales charts, low-stock warnings, user access toggles, and Cloudinary multi-image product CRUD.",
    },
    {
      title: "Immutable Order Records",
      description:
        "Historical order receipts remain accurate regardless of subsequent catalog price updates.",
    },
  ],
  learnings: [
    "Managing TanStack Query cache invalidation and optimistic UI updates for cart and catalog changes.",
    "Implementing raw-body HMAC signature verification for payment gateway webhooks.",
    "Designing compound index strategies in MongoDB for fast multi-facet catalog filtering.",
  ],
};
