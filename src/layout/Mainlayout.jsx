import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
export default function Mainlayout() {
  return (
   <div className="">
   <Navbar/>
   <main>
    <Outlet></Outlet>
   </main>
   <Footer/>
 </div>
  )
}
