import CommonTopSection from "../components/CommonTopSection"
import { timelineData } from "../utility/Yearsdata"
import { useState } from "react"
export default function About() {
  const [getyears,setGetYears]=useState(timelineData[0])
  console.log(getyears)
  return (
    <section>
    <CommonTopSection/>
   
    <section className="flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5 lg:h-[500px]">
      <div className="flex gap-4 lg:gap-10 items-center justify-center border-b-2 ">
      {
        timelineData.map((data)=>
          <h4 className="cursor-pointer flex flex-col items-center justify-center gap-2" onClick={()=>setGetYears(data)}>
           {/* Dot */}
                  <div
                    className={`w-3 h-3 rounded-full -mt-[5px] mb-3 transition-all duration-300  ${
                      getyears?.year === data.year
                        ? "bg-white scale-125"
                        : "bg-gray-600 group-hover:bg-gray-400"
                    }`}
                  ></div>
                
          
          {data.year}</h4>
       
        )
       
      }
    </div>
      <div>
      {
        getyears&&<div className="flex flex-col gap-4"> 
        <h3 className="text-2xl">{getyears.title}</h3>
          <p>{getyears.description}</p>
        </div>
      }
      </div>
    </section>
     
    </section>
   
  )
}
