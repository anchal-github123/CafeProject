import logo from "/logo.svg"
import { NavLink } from "react-router-dom"
// import navdata from utility............
import { navdata } from "../utility/navbardata"
// import mobileView navbar..........
import MobileNav from "./MobileNav"
export default function Navbar() {
 return (
   <header className="firstpart">
   <div className="relative z-50 flex  items-center justify-between py-2 w-full max-w-7xl m-auto px-3">
   {/* logo */}
   <div className="flex items-center justify-center mt-2 ">
    <img src={logo} alt="logo" height={65} width={65}></img>
   </div>
   {/* nav items */}
   {/* Desktop view Navbar................................................... */}
   <nav className="hidden lg:flex">
   <ul className="flex items-center gap-11">
   {
    navdata.map((navitem,ind)=>
        <li key={ind}>
          <NavLink to={navitem.url} className={({ isActive }) =>
              isActive
                ? "text-shadow-white"
                : "text-gray-400 hover:text-white"
            }
          >{navitem.name}</NavLink>
        </li>)
   }
   </ul>
</nav>
{/* Mobile View Navbar................................................ */}
<div className="lg:hidden">
  <MobileNav navdata={navdata} />
</div>
</div>
</header>

  )
}
