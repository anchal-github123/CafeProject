import CommonTopSection from "../components/CommonTopSection"
import {imagegallery} from "../utility/imagegaller"

export default function Photos() {
  return (
    <section >
    <CommonTopSection/>
    <div className="flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5">
        <section>

        </section>
        <section >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {
            imagegallery.map((photo)=>
                <div className=" lg:max-w-[300px] lg:h-[300px] overflow-x-hidden">
                    <img src={photo.img} alt="" loading="lazy" className="object-cover w-full h-full"></img>
                </div>
            )
        }
     </div>
        </section>
        </div>
    </section>
  
  )
}
