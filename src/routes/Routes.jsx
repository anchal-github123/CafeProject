import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";
import Mainlayout from "../layout/Mainlayout";

// Lazy-loaded pages
const Home = lazy(() => import("../pages/home/Home"));
const Photos = lazy(() => import("../pages/Photos"));
const About = lazy(() => import("../pages/About"));
const Drinks = lazy(() => import("../pages/Drinks"));
const SmallHunger = lazy(() => import("../pages/SmallHunger"));
const Suggestion = lazy(() => import("../pages/Suggestion"));
const Contact = lazy(() => import("../pages/Contact"));

export default function Routes() {
  const routes = createBrowserRouter([
    {
      path: "/", // root path
      element: <Mainlayout />, // parent layout
      children: [
        { index: true, element: <Home /> },
        { path: "/photos", element: <Photos /> },
        { path: "/about", element: <About /> },
        { path: "/drinks", element: <Drinks /> },
        { path: "/small-hunger", element: <SmallHunger /> },
        { path: "/suggestions", element: <Suggestion /> },
        { path: "/contact", element: <Contact /> },
      ],
    },
  ]);

  return (
    <Suspense
      fallback={
        <div className="h-screen flex flex-col gap-4 items-center justify-center bg-black text-white">
          {/* Spinner */}
          <div className="w-12 h-12 border-4 border-t-transparent border-yellow-400 rounded-full animate-spin"></div>
          <p className="text-lg font-medium tracking-wide">Loading...</p>
        </div>
      }
    >
      <RouterProvider router={routes} />
    </Suspense>
  );
}
