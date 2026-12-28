import { Outlet } from "react-router-dom";
import { ScrollToTop } from "@/components/common/PageLoader";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export default function MainLayout() {
  return (
    <>
      <ScrollToTop />
      <ScrollProgress />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
