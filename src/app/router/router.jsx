import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

const MainLayout = lazy(() => import("@/components/layout/MainLayout"));
const HomePage = lazy(() => import("@/features/home/HomePage"));
const AboutPage = lazy(() => import("@/features/about/AboutPage"));
const ProjectsPage = lazy(() => import("@/features/projects/ProjectsPage"));
const ProjectDetailPage = lazy(() =>
  import("@/features/projects/ProjectDetailPage")
);
const ArticlesPage = lazy(() => import("@/features/articles/ArticlesPage"));
const ArticleDetailPage = lazy(() =>
  import("@/features/articles/ArticleDetailPage")
);
const ResumePage = lazy(() => import("@/features/resume/ResumePage"));
const ContactPage = lazy(() => import("@/features/contact/ContactPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "projects/:slug", element: <ProjectDetailPage /> },
      { path: "articles", element: <ArticlesPage /> },
      { path: "articles/:slug", element: <ArticleDetailPage /> },
      { path: "resume", element: <ResumePage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
