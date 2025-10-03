import Button from "../../components/Button";
import MiddleHeadingandpara from "../../components/MiddleHeadingandpara";
import galleryImages from "../../utility/gallery";
import { motion } from "motion/react"

export default function Hero3() {
  return (
   <section className="flex flex-col gap-10">
   <div className="flex flex-col items-center justify-center gap-5">
   <MiddleHeadingandpara para="During the weekend at Café Regina you can treat yourself to a delicious hot meal that is prepared with a lot of care and love. Our chef gets to work and conjures up traditional Flemish classics that will delight your taste buds. So be sure to drop by or contact this business!" heading="Weekend Suggestion"/>
    <Button text="Read more"></Button>
   </div>
   <div 
   className="grid grid-cols-6 items-center gap-1">
   {
    galleryImages.map((galleryItem)=>
        <motion.div 
        whileHover={{
          scale:1.2,
          zIndex:50
          
        }}
        transition={{duration:0.3}}
        key={galleryItem.id} className={`${galleryItem.rotate} `}>
            <img src={galleryItem.src} className="h-[250px] w-[400px] rounded-t-full object-cover " loading="lazy"></img>
        </motion.div>)
   }
   </div>
   </section>
  )
}
