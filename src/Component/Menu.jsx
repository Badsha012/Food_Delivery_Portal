

const Menu = () => {
 
  const menuItems = [
    {
      id: 1,
      name: "Grilled Chicken Burger",
      price: "250 TK",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
      rating: "4.8"
    },
    {
      id: 2,
      name: "Margherita Pizza",
      price: "450 TK",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80",
      rating: "4.9"
    },
    {
      id: 3,
      name: "Creamy Alfredo Pasta",
      price: "320 TK",
      image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=500&q=80",
      rating: "4.7"
    },
    {
      id: 4,
      name: "Crispy Peri Peri Fries",
      price: "120 TK",
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80",
      rating: "4.5"
    },
    {
      id: 5,
      name: "Sizzling Chocolate Brownie",
      price: "180 TK",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80",
      rating: "4.9"
    },
    {
      id: 6,
      name: "Refreshing Mojito",
      price: "150 TK",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80",
      rating: "4.6"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-950 mb-3 flex items-center justify-center gap-2">
            <span>🍽️</span> Our Popular Menu
          </h2>
          <p className="text-gray-600 max-w-md mx-auto">
            Handpicked dishes prepared with fresh ingredients and love by our master chefs.
          </p>
        </div>

        {/* Menu Cards Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group flex flex-col"
            >
              {/* Image Container with Rating Tag */}
              <div className="relative h-56 w-full overflow-hidden bg-gray-200">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-amber-600 font-bold px-2.5 py-1 rounded-full text-sm shadow-sm flex items-center gap-1">
                  ⭐ {item.rating}
                </span>
              </div>

              {/* Card Body Content */}
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-200 mb-4">
                    {item.name}
                  </h3>
                </div>
                
                {/* Card Footer (Price & Button) */}
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
                  <span className="text-xl font-extrabold text-orange-600">
                    {item.price}
                  </span>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-xl text-sm transition-colors duration-200 shadow-md shadow-orange-500/10">
                    Order Now
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Menu;