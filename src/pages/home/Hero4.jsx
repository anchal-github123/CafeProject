import MiddleHeadingandpara from "../../components/MiddleHeadingandpara"
import Button from "../../components/Button"
import roomCardsData from "../../utility/roomdata"
import { useRef } from "react";
export default function Hero4() {
    const scrollpoint=useRef(null)
    const slideCards=(direction)=>{
        const cardWidth = 220;  // Your card width
    const gap = 20;         // gap-5 = 20px in Tailwind
    const scrollAmount = cardWidth + gap;  // 820px total
        if(direction=='left'){
            scrollpoint.current.scrollLeft-=scrollAmount

        }
        else{
             scrollpoint.current.scrollLeft+=scrollAmount
            }
    }
  return (
    <section className="flex flex-col gap-5">
         <div className="flex flex-col items-center justify-center gap-5">
           <MiddleHeadingandpara para="During the weekend at Café Regina you can treat yourself to a delicious hot meal that is prepared with a lot of care and love. Our chef gets to work and conjures up traditional Flemish classics that will delight your taste buds. So be sure to drop by or contact this business!" heading="Weekend Suggestion"/>
            <div className="flex gap-4"> 
            <div className="rotate-180" onClick={()=>slideCards('left')}>  
             <Button text="" className=""></Button>
             </div>
               <div onClick={()=>slideCards('right')}>
            <Button text="" className=""></Button>
             </div>
           </div>
         </div>
           <div className="flex gap-5 overflow-x-hidden scroll-smooth  " ref={scrollpoint}>
           {
            roomCardsData.map((card)=>
                <div key={card.id} className=" min-w-[250px] p-2 flex flex-col justify-center">
                <img src={card.image} alt="room image" loading="lazy"></img>
                <p>{card.date}</p>
                <h3 className="text-xl">{card.title}</h3>
                <p className="text-[15px]">{card.description}</p>
                <div>   <button>{card.buttonText}</button></div>
             </div>
            )
           }
            
           </div>
    </section>
  )
}
