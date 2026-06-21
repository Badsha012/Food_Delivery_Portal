

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent cursor-pointer">
              🍕 FoodieExpress
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="flex space-x-8 text-gray-700 font-medium">
            <li>
              <a href="#home" className="flex items-center gap-2 py-2 px-1 hover:text-orange-500 transition-colors duration-200 border-b-2 border-transparent hover:border-orange-500">
                <span>🏠</span> Home
              </a>
            </li>
            <li>
              <a href="#menu" className="flex items-center gap-2 py-2 px-1 hover:text-orange-500 transition-colors duration-200 border-b-2 border-transparent hover:border-orange-500">
                <span>📋</span> Menu
              </a>
            </li>
            <li>
              <a href="#order" className="flex items-center gap-2 py-2 px-1 hover:text-orange-500 transition-colors duration-200 border-b-2 border-transparent hover:border-orange-500">
                <span>🛒</span> Order
              </a>
            </li>
            <li>
              <a href="#contact" className="flex items-center gap-2 py-2 px-1 hover:text-orange-500 transition-colors duration-200 border-b-2 border-transparent hover:border-orange-500">
                <span>📞</span> Contact
              </a>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;