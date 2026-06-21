

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-4">
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
              🍕 FoodieExpress
            </span>
            <p className="text-sm leading-relaxed text-gray-400">
              Fresh and delicious meals delivered straight to your doorstep. Your ultimate hunger partner, operating 24/7.
            </p>
            {/* Social Icons Placeholder */}
            <div className="flex space-x-4 pt-2">
              <a href="#facebook" className="w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-orange-500 hover:scale-110 transition-all duration-200">🌐</a>
              <a href="#instagram" className="w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-orange-500 hover:scale-110 transition-all duration-200">📸</a>
              <a href="#twitter" className="w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-orange-500 hover:scale-110 transition-all duration-200">🐦</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 border-l-4 border-orange-500 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-orange-500 transition-colors duration-200">Home</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition-colors duration-200">Our Menu</a></li>
              <li><a href="#features" className="hover:text-orange-500 transition-colors duration-200">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors duration-200">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 border-l-4 border-orange-500 pl-3">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <span>📍</span> Dhaka, Bangladesh
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span> +880 1234-567890
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span> support@foodieexpress.com
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 border-l-4 border-orange-500 pl-3">
              Join Our Newsletter
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get special discounts and offers!
            </p>
            <form className="flex flex-col sm:flex-row gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your Email" 
                className="w-full bg-gray-900 border border-gray-800 text-white rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-orange-500 transition-colors duration-200"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm px-4 py-2 rounded-xl transition-colors duration-200">
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar (Copyright) */}
        <div className="border-t border-gray-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} FoodieExpress. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;