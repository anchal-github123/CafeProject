
export default function ImagechangeFun({images,currentIndex, setCurrentIndex}) {
 

  return (
    <div className="text-center flex items-center justify-center gap-4">
    {
      images.map((ele,ind)=>{
       return <button
       key={ind}
       onClick={()=>setCurrentIndex(ind)}  
        className={`${currentIndex==ind?"text-white":"text-gray-400"}`}>
         <span>{String(ind+1).padStart(2,"0")}</span>
        </button>
      })}
      
    </div>
  );
}
