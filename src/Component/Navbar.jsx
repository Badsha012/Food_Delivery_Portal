import React, { useState } from 'react';

const Navbar = () => {
  // মোবাইল মেনু ওপেন/ক্লোজ করার জন্য স্টেট
  const [isOpen, setIsOpen] = useState(false);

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

          {/* Desktop Navigation Links (বড় স্ক্রিনে দেখাবে, মোবাইলে লুকে যাবে) */}
          <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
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

          {/* Mobile Menu Button (শুধুমাত্র মোবাইলে দেখাবে) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-gray-700 hover:text-orange-500 focus:outline-none transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                // ক্লোজ (X) আইকন
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L12 12M12 12l6 6M12 12m6-6L12 12m0 0L6 8" />
                </svg>
              ) : (
                // হ্যামবার্গার (তিন লাইন) আইকন
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown (মোবাইল স্ক্রিনে ক্লিক করলে স্লাইড হয়ে বের হবে) */}
      <div className={`md:hidden bg-white border-t border-gray-100 transition-all duration-300 ease-in-out ${isOpen ? "max-h-64 opacity-100 py-4" : "max-h-0 opacity-0 overflow-hidden"}`}>
        <ul className="px-4 space-y-3 font-medium text-gray-700">
          <li>
            <a 
              href="#home" 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-orange-50 hover:text-orange-500 transition-all"
            >
              <span>🏠</span> Home
            </a>
          </li>
          <li>
            <a 
              href="#menu" 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-orange-50 hover:text-orange-500 transition-all"
            >
              <span>📋</span> Menu
            </a>
          </li>
          <li>
            <a 
              href="#order" 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-orange-50 hover:text-orange-500 transition-all"
            >
              <span>🛒</span> Order
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-orange-50 hover:text-orange-500 transition-all"
            >
              <span>📞</span> Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;