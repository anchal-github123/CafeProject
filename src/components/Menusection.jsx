export const MenuSection = ({ title, items }) => (
    <div className="mb-12">
      <h2 className="text-xl md:text-2xl font-serif mb-6 pb-3 border-b border-gray-700 tracking-wide">
        {title}
      </h2>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-sm md:text-base text-gray-300 font-light">
                {item.name}
              </h3>
            </div>
            <div className="ml-4 text-sm md:text-base text-white font-light">
              {item.price}
            </div>
          </div>
        ))}
      </div>
    </div>
  );