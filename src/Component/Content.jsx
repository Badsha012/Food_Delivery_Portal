
const Features = () => {
  const stats = [
    { id: 1, value: "15k+", label: "Happy Customers" },
    { id: 2, value: "50+", label: "Restaurant Partners" },
    { id: 3, value: "99.9%", label: "On-time Deliveries" }
  ];

  const features = [
    {
      id: 1,
      icon: "⚡",
      title: "Super Fast Delivery",
      description: "Our dedicated riders ensure your food arrives hot and fresh at your doorstep within 30 minutes."
    },
    {
      id: 2,
      icon: "🌿",
      title: "Fresh & Healthy Ingredients",
      description: "We strictly collaborate with top-rated restaurants that use 100% fresh and hygienic ingredients."
    },
    {
      id: 3,
      icon: "📍",
      title: "Live Order Tracking",
      description: "Track your delicious meals in real-time from the kitchen chef right to your home station."
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
     
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-orange-100 rounded-full blur-3xl opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
   
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          
         
          <div className="relative group mx-auto lg:mx-0 w-full max-w-md lg:max-w-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-red-600 rounded-[2rem] transform rotate-3 scale-102 opacity-15 group-hover:rotate-1 transition-transform duration-500 ease-out"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-[2rem] blur opacity-20 group-hover:opacity-30 transition duration-500"></div>
            
            <img 
              src="https://i.ibb.co.com/tMc35cyb/pngtree-illustration-of-a-food-delivery-rider-wearing-a-safety-helmet-on-png-image-16843034.webp" 
              alt="Delivery Rider" 
              className="relative z-10 rounded-[2rem] w-full h-[450px] object-cover shadow-2xl border border-gray-100/50 transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>

       
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 font-bold tracking-wider uppercase text-xs px-4 py-2 rounded-full shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              Why Choose Us
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 leading-tight">
              We Do More Than Just Deliver Food – We Deliver <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Happiness!</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              We understand that hunger can strike at any time. That's why we have built a seamless portal connecting you to your favorite local culinary masters, backed by a lightning-fast delivery infrastructure.
            </p>

        
            <div className="grid grid-cols-3 gap-4 pt-4 max-w-md mx-auto lg:mx-0 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.id} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gray-900">{stat.value}</div>
                  <div className="text-xs text-gray-500 font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button className="group bg-gray-950 hover:bg-gray-900 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-gray-950/10 flex items-center gap-2 mx-auto lg:mx-0 hover:shadow-orange-600/10">
                Learn More About Us 
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
            </div>
          </div>

        </div>

   
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="group p-8 rounded-3xl bg-gray-50/50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-orange-200 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white shadow-md shadow-gray-100 flex items-center justify-center text-3xl mb-6 group-hover:-translate-y-1 group-hover:bg-orange-50 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-200">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;