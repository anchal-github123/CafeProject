import { ChevronRight } from 'lucide-react';
export default function Button({text}) {
  return (
     <div className="flex items-center gap-2">
      <button>{text} </button>
         <div className="flex items-center">
         <div className="w-[100px] h-0.5 bg-gray-300 rounded-xl">  </div>
          <div className="w-8 h-8 border-1 rounded-full flex items-center justify-center"><ChevronRight className="inline-flex"/></div>
         </div>
         </div>
  )
}
