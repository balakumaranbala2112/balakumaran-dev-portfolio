import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "@/app/providers/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PageLoader } from "@/components/common/PageLoader";
import router from "@/app/router/router";

export default function App() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <Suspense fallback={<PageLoader />}>
          <RouterProvider router={router} />
        </Suspense>
      </MotionProvider>
    </ThemeProvider>
  );
}
