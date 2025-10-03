import { MenuSection } from '../components/Menusection'
import CommonTopSection from '../components/CommonTopSection'
import { menuData } from '../utility/Drinksdata'
import BottomBox from '../components/BottomBox'
export default function SmallHunger() {
  return (
    <section>
        <CommonTopSection></CommonTopSection>
           <section className='flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5'>
           <div className='grid grid-col-1 lg:grid-cols-2 gap-20'>
            <MenuSection title="ICE SUMMER BLEND" items={menuData.iceSummerBlend} />
                    <MenuSection title="ICE SUMMER COCKTAIL" items={menuData.iceSummerCocktail} />
           </div>
                   
                    
            </section>
            <section>
            <BottomBox/>

            </section>
        
    </section>
   
  )
}
