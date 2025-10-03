import { imagegallery } from "../../utility/imagegaller";
import { useRef } from "react";
import Button from "../../components/Button";
export default function Hero5() {
    const scrollpoint=useRef(null);

    const slideCards=(direction)=>{
        if(direction=='left'){
            scrollpoint.current.scrollLeft-=200;

        }
        else{
              scrollpoint.current.scrollLeft+=200;

        }
    }
  return (
   <section className="lg:flex gap-20 justify-center items-center">
   <div className="flex flex-col gap-3">
 <h3 className="text-3xl">Photo Gallery</h3>
 <p className="text-[14px] ">If you are looking for an authentic café in Zelzate, Café Regina is the right place for you! You can be inspired by the atmospheric photos on this page. This gives you a taste of what you can expect when you visit the café. So be sure to check out these photos! </p>
       <div className="flex gap-4"> 
     <div className="rotate-180" onClick={()=>slideCards('left')}>  
         <Button text="" className=""></Button>
     </div>
     
     <div onClick={()=>slideCards('right')}>
         <Button text="" className=""></Button>
     </div>
 </div>
   </div>
   <div className="flex overflow-x-hidden scroll-smooth gap-5" ref={scrollpoint}>
   {
    imagegallery.map((img)=>
        <div className="min-w-[150px]"><img src={img.img} alt="Food image" loading="lazy" className="object-cover h-[200px] w-[400px]"></img></div>
    )
   }
    
   </div>

   </section>
  )
}
