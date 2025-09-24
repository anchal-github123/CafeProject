import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Mainlayout from "../layout/Mainlayout"
import Home from "../pages/home/Home";
import About from "../pages/About";
export default function Routes() {

    const routes=createBrowserRouter([
       {
      path: "/",                // root path
      element: <Mainlayout />,  // parent layout
      children: [
        { index: true, element: <Home /> },     
         { index: "/about", element: <About /> },
       
      
      ],
    }, ])
  return (
   <RouterProvider router={routes}></RouterProvider>
  )
}
