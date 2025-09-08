import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Animated Background Circles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-green-400/20 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-400/20 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-yellow-400/20 rounded-full animate-ping"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-purple-400/20 rounded-full animate-pulse"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Welcome to <span className="text-green-600">DigiShivar AI</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600">
          Smart Agriculture Assistant for Farmers 🚜
        </p>
        <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
