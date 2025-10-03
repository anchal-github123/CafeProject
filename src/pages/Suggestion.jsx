import { MenuSection } from '../components/Menusection'
import CommonTopSection from '../components/CommonTopSection'
import { menuData } from '../utility/Drinksdata'
import BottomBox from '../components/BottomBox'
import MiddleHeadingandpara from "../components/MiddleHeadingandpara";

export default function Suggestion() {
  return (
    <section>
        <CommonTopSection/>
        <section className='flex flex-col gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5'>
            <MiddleHeadingandpara/>
            <div>
                        <MenuSection title="BEER ON TAP" items={menuData.beer} />
                       
                      </div>

        </section>
        <section>
            <BottomBox/>
        </section>
    </section>
  )
}
