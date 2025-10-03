import Button from "./Button";

export default function CommonTopSection() {
  return (
    <section className="firstpart">
      <div className=" flex flex-col md:flex-row justify-between items-center  gap-10 max-w-7xl m-auto px-5 py-3 md:px-7 lg:px-6 lg:py-5">
        
        {/* Left Heading */}
        <div>
          <h2 className="text-3xl md:text-7xl font-serif leading-tight">
            View The Extensive <br /> Drinks Menu
          </h2>
            <Button text="Contact"></Button>
        </div>

        {/* Right Paragraph */}
        <div className="md:max-w-xl">
          <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
            Would you like to enjoy an extensive drinks menu in a
            vibrant and fun party-loving space? Then join us, because
            Craft Bazaar is the place to be! You will find many different
            drinks here, so no matter what taste in food or mood you will
            be in, we can assure that there is something for you.
          </p>
         
          
         
        </div>
       
      </div>
    </section>
  );
}
