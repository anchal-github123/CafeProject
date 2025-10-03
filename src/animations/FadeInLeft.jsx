import { motion } from "motion/react"

export default function FadeInLeft({children}) {
  return (
   <motion.div
   initial={{opacity:0, x:-50}}
     whileInView={{ opacity: 1, x: 0 }}
   transition={{duration:0.8,ease:"easeOut"}}
   viewport={{once:true,amount:0.2}}
   >
   {children}
 </motion.div>
  )
}
