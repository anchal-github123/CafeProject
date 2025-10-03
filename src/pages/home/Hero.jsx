import { useState } from "react";
// import bar from "../assets/bar.jpg";
import drink1 from "../../assets/c93c08cb77ebd9c102e2d9d4b68b67a3b28e358c.jpg";

// import wine from "../assets/wine.jpg";
import ImagechangeFun from "../../components/ImagechangeFun";
import { slides } from "../../utility/imageSlidedata";
import Button from "../../components/Button";
import TextAnimation from "../../animations/TextAnimation";
import FadeInLeft from "../../animations/FadeInLeft";
import FadeInRight from "../../animations/FadeInRight";
export default function Hero() {
   const [currentIndex, setCurrentIndex] = useState(0);
  return (
<section className="flex flex-col">
    {/* hero image section */}
    <div className="grid grid-cols-1  md:grid-cols-[1fr_3fr] lg:grid-cols-[2fr_3fr_2fr]  place-content-center gap-5  md:gap-8  lg:gap-12  w-full relative">
    {/* Left column (1/4 width) → Café title + image==============================================================================================*/}
    <div className="flex flex-col items-center justify-center lg:justify-between">
        {/*top  text*/}
        <div className="flex items-center justify-center gap-3">
        <h1 className="text-3xl">CAFE<br></br> REGINA</h1>
        <div className="flex flex-col  gap-2">
        <div className="w-[150px] h-0.5 bg-gray-300 rounded-xl"></div>
        <p className="">GROTE MARKT 15, 9060 ZELZATE</p>
        </div>
        </div>
        {/* bottom image */}
       <FadeInLeft>  <div className="hidden md:block rounded-b-md relative ">
       <img src={slides[currentIndex].left}
                    alt="drink image" loading="lazy" className="rounded-b-full h-[300px] w-[280px] object-cover "></img>
                                {/* White Overlay */}
         <div className="absolute inset-0 bg-white/10 rounded-b-full "></div>     
         </div></FadeInLeft> 
      </div>
   {/* Middle column (2/4 width) → Big drink image ==================================================================================================*/}
    <div className="flex items-center justify-center">
      <div className="rounded-b-md flex items-center justify-center relative">
        <img src={slides[currentIndex].middle} alt="drink image" loading="lazy" className=" h-[400px] w-[300px] lg:h-[560px] lg:w-[500px] object-cover rounded-t-full "></img>
                                {/* White Overlay */}
          <div className="absolute inset-0 bg-white/5 rounded-t-full"></div>
        </div>
      </div>

    {/* Right column (1/4 width) → ========================================================================================================================*/}
    <div className="flex flex-col items-center justify-center lg:justify-between px-4">
       {/* top image */}
       <FadeInRight><div className="relative hidden lg:block  ">
       <img src={slides[currentIndex].right} alt="drink image" loading="lazy" className="rounded-t-full h-[300px] w-[280px] wobject-cover"></img>
                                 {/*White Overlay  */}
       <div className="absolute inset-0 bg-white/10 rounded-t-full"></div>
      </div></FadeInRight>
      {/* botton paragraph and button */}
      <div className="flex flex-col items-center justify-center gap-4 lg:gap-8">
       <p className="hidden md:block">Café Regina is not only the oldest, but also the nicest café in Zelzate and the surrounding area.
         So be sure to come by and enjoy a good time! </p>
         <Button text="Contact"></Button>
     
         </div>
         </div>

         {/*Over layer text ====================================================================================================================================  */}
      
         <div className="absolute text-5xl sm:text-5xl md:text-7xl  lg:text-[6.6rem]  text-center flex items-center justify-center inset-0 ">
               <TextAnimation>
                <h1>Geniet van een <br></br>Gezellige tijd bij<br></br> café regina</h1>
               </TextAnimation> 
         </div>
        
   </div>

   <div className="text-center mt-1 lg:mt-3">
 <ImagechangeFun images={slides} currentIndex={currentIndex} setCurrentIndex={setCurrentIndex}></ImagechangeFun>
   </div>

  
</section>
  );
}
