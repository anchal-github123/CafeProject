import { NavLink } from "react-router-dom";
import { useState } from "react"
// Mobile Menu open & close Icon
import { Menu, X  } from 'lucide-react';
// import motion for animation
import {  motion,AnimatePresence  } from "motion/react"
export default function MobileNav({navdata}) {
// usestate for mobileviw nav 
  const [isMobileNavOpen,setIsMobileNavOpen]=useState(false)
// handel the function for toggle mobile view navbar
  function handelmobileNav(){
   setIsMobileNavOpen(!isMobileNavOpen)
  }
  return (
    <>
{/* menu icon toggle for mobile view................................ */}
<motion.div
className=""
animate={{rotate:isMobileNavOpen?180:0}}
transition={{duration:0.3}}
 onClick={handelmobileNav}>
{
  isMobileNavOpen?<X></X>:<Menu/>
}
</motion.div>
{/* Show mobile view navbar items........................................ */}
<AnimatePresence>
{
  isMobileNavOpen&&

    <motion.div 
    initial={{x:-100,opacity:0}}
    animate={{x:0, opacity:1}}
    exit={{x:100,opacity:0}}
    transition={{duration:0.4, ease:"easeInOut"}}
    
  className="absolute top-20 left-0 w-full drop-shadow-2xl z-50 lg:hidden 
             bg-white/10 backdrop-blur-md border border-white/20 rounded-xl">
      <ul className="flex flex-col gap-5 p-6">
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
    </motion.div>
}
</AnimatePresence>
    </>
  )
}

