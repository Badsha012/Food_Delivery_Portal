

const Header = () => {
  return (
    <header className="relative bg-gradient-to-r from-orange-50 to-amber-50 py-20 md:py-32 overflow-hidden">
      {/* ব্যাকগ্রাউন্ডের জন্য কিছু ডেকোরেটিভ শেপ বা আলো (Optional) */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-red-200 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* মেইন টাইটেল বা অ্যানিমেশন সহ বড় লেখা */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          <span className="inline-block animate-bounce mr-2">🍕</span>
          <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Food Delivery
          </span> Portal
        </h1>

        {/* সাব-টাইটেল বা ছোট ডেসক্রিপশন */}
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 font-medium leading-relaxed mb-10">
          Fast, Fresh, and Delicious Meals Delivered Straight to Your Door. 
          Your favorite food is just a click away!
        </p>

        {/* কল-টু-অ্যাকশন বাটনস (অ্যাক্টিভিটি বাড়ানোর জন্য) */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg hover:shadow-orange-500/30 hover:scale-105 transition-all duration-200">
            Order Now 🛒
          </button>
          <button className="w-full sm:w-auto bg-white text-gray-800 font-semibold px-8 py-3.5 rounded-full border border-gray-200 shadow-sm hover:bg-gray-50 hover:scale-105 transition-all duration-200">
            Explore Menu 📋
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;