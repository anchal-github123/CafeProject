import glassimg from "../../assets/mainglass.png";
import mainchipsimg from "../../assets/mainchips.webp"
import LeftRightTextandMiddleimg from "../../components/LeftRightTextandMiddleimg";
import { motion } from "motion/react"

export default function Hero2() {
    const drinks=["Beers Bottle","Aperitifs/Degestives","Draft beers","Soft drinks" ]
  return (
  <motion.section
  
   className="flex flex-col gap-3">
  <LeftRightTextandMiddleimg lefttextheading="Extensive Drinks" lefttextpara="At Café Regina you will always find something you would like to drink. They have a very extensive drinks menu, so there is something for everyone. So be sure to contact us via telephone number or email address or simply drop by the café for a pleasant time!" img={glassimg} rightarr={drinks}></LeftRightTextandMiddleimg>

 <LeftRightTextandMiddleimg lefttextheading="Extensive Drinks" lefttextpara="At Café Regina you will always find something you would like to drink. They have a very extensive drinks menu, so there is something for everyone. So be sure to contact us via telephone number or email address or simply drop by the café for a pleasant time!" img={mainchipsimg} rightarr={drinks}></LeftRightTextandMiddleimg>
 </motion.section>
  )
}
