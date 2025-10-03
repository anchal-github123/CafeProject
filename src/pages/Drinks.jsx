import CommonTopSection from "../components/CommonTopSection";
import { menuData } from "../utility/Drinksdata";
import { MenuSection } from "../components/Menusection";
export default function Drinks() {
  return (
    <section>
    <CommonTopSection></CommonTopSection>
  
<section>
<div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {/* Left Column */}
          <div>
            <MenuSection title="BEER ON TAP" items={menuData.beer} />
            <MenuSection title="SOFT DRINKS" items={menuData.softDrinks} />
            <MenuSection title="ICE SUMMER BLEND" items={menuData.iceSummerBlend} />
            <MenuSection title="ICE SUMMER COCKTAIL" items={menuData.iceSummerCocktail} />
          </div>

          {/* Right Column */}
          <div>
            <MenuSection title="CLASSIC COCKTAILS" items={menuData.cocktails} />
            <MenuSection title="WINE" items={menuData.wine} />
            <MenuSection title="WHISKEY" items={menuData.whiskey} />
            <MenuSection title="HOT BLENDS" items={menuData.hotBlends} />
          </div>
        </div>
      </div>
    </section>
    

    </section>
  
  )
}
