import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
export default function Mainlayout() {
  return (
   <div className="max-w-7xl m-auto px-3">
  
   <Navbar/>
   <main>
    <Outlet></Outlet>
   </main>
   <Footer/>
 </div>
  )
}
