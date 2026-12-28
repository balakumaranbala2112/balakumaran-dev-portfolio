import { Outlet, useLocation } from "react-router-dom";
import { ScrollToTop } from "@/components/common/PageLoader";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PageTransition } from "@/components/motion/PageTransition";

export default function MainLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <PageTransition key={pathname}>
        <Outlet />
      </PageTransition>
      <Footer />
    </>
  );
}
