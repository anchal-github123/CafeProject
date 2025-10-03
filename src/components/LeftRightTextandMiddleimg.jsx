import Button from "./Button"
import { motion } from "motion/react"

export default function LeftRightTextandMiddleimg({lefttextheading,lefttextpara,img,rightarr}) {
  return (
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_2fr_1.5fr] gap-8 md:gap-12 lg:gap-16 place-content-center items-center py-4">
     {/* Left text */}
     <div className="flex flex-col items-start justify-center gap-4 lg:gap-5">
       <h2 className="text-3xl lg:text-4xl font-serif">{lefttextheading}</h2>
       <p className="text-sm lg:text-base text-gray-300 leading-relaxed">{lefttextpara}</p>
     </div>
     
     {/* Center image */}
     <motion.div
       whileHover={{
         scale: 1.02,
       }}
       transition={{ type: "spring", stiffness: 200, damping: 15 }}
       className="relative w-full flex items-center justify-center"
     >
       <div className="relative w-full aspect-square max-w-md mx-auto">
         <img 
           src={img} 
           alt="glass" 
           loading="lazy" 
           className="w-full h-full object-cover drop-shadow-2xl"
           style={{
             filter: 'brightness(1.1) contrast(1.15) saturate(1.1)'
           }}
         />
       </div>
     </motion.div>
     
     {/* Right menu items */}
     <div className="flex flex-col items-start lg:items-start justify-center gap-5 lg:gap-6">
       <div className="flex flex-col gap-3 lg:gap-4 w-full">
         {rightarr.map((ele, i) => (
           <h2 key={i} className="text-xl lg:text-2xl font-serif tracking-wide">
             {ele}
           </h2>
         ))}
       </div>
       <Button text="ALL Menu" />
     </div>
   </div>
  )
}