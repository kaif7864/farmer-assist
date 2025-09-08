import React from "react";

const Farmer = () => {
  const farmers = [
    {
      name: "Ramesh Patil",
      location: "Akola, Maharashtra",
      type: "Cotton Farmer",
      rating: 5,
      testimonial:
        "DigiShivar AI helped me identify pest problems early and saved my entire cotton crop. The AI recommendations increased my yield by 30% this season.",
      image:
        "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      name: "Sunita Deshmukh",
      location: "Yavatmal, Maharashtra",
      type: "Soybean Farmer",
      rating: 5,
      testimonial:
        "The weather predictions and farming advice are incredibly accurate. I now plan my irrigation and spraying based on DigiShivar AI recommendations.",
      image:
        "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      name: "Vijay Kumar",
      location: "Nagpur, Maharashtra",
      type: "Mixed Farming",
      rating: 5,
      testimonial:
        "As a progressive farmer, DigiShivar AI has become my digital farming partner. The multilingual support makes it easy for my entire family to use.",
      image:
        "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
  ];

  const renderStars = (count) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-yellow-400"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ));
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-green-600 font-semibold text-lg">Farmer Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Farmers Say About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real experiences from farmers who have transformed their agricultural practices with DigiShivar AI's intelligent guidance and support.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {farmers.map((farmer, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-green-200 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-br from-green-100 to-blue-100 p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-quote h-6 w-6 text-green-600 group-hover:animate-pulse"
                    >
                      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
                    </svg>
                  </div>
                </div>
                <div className="flex justify-center space-x-1 mb-4">{renderStars(farmer.rating)}</div>
                <blockquote className="text-gray-700 text-center mb-6 leading-relaxed italic group-hover:text-gray-800 transition-colors duration-300">
                  "{farmer.testimonial}"
                </blockquote>
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <img
                        src={farmer.image}
                        alt={farmer.name}
                        className="w-16 h-16 rounded-full object-cover border-4 border-green-100 group-hover:border-green-200 transition-colors duration-300"
                      />
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1 group-hover:text-green-700 transition-colors duration-300">
                    {farmer.name}
                  </h4>
                  <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mb-1">
                    <span>{farmer.location}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 text-sm text-green-600 font-medium">
                    <span>{farmer.type}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Scroll */}
        <div className="lg:hidden">
          <div className="overflow-x-auto pb-6 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
            <div className="flex space-x-6 w-max">
              {farmers.map((farmer, idx) => (
                <div
                  key={idx}
                  className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100 relative overflow-hidden w-80 flex-shrink-0 transform transition-all duration-300"
                >
                  <div className="relative z-10">
                    <div className="flex justify-center mb-4">
                      <div className="bg-gradient-to-br from-green-100 to-blue-100 p-3 rounded-full">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-quote h-5 w-5 text-green-600"
                        >
                          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
                          <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"></path>
                        </svg>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-1 mb-4">{renderStars(farmer.rating)}</div>
                    <blockquote className="text-gray-700 text-center mb-4 leading-relaxed italic">
                      "{farmer.testimonial}"
                    </blockquote>
                    <div className="text-center">
                      <div className="flex justify-center mb-2">
                        <img
                          src={farmer.image}
                          alt={farmer.name}
                          className="w-14 h-14 rounded-full object-cover border-4 border-green-100"
                        />
                      </div>
                      <h4 className="font-bold text-gray-900 text-md mb-1">{farmer.name}</h4>
                      <div className="text-sm text-gray-600 mb-1">{farmer.location}</div>
                      <div className="text-sm text-green-600 font-medium">{farmer.type}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Farmer;
