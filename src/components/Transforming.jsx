import React from "react";

const Transforming = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="lucide lucide-award h-6 w-6 text-yellow-600 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="12" cy="8" r="6" />
              <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
            </svg>
            <span className="text-yellow-600 font-semibold text-lg">
              Our Impact
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="lucide lucide-award h-6 w-6 text-yellow-600 animate-pulse"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <circle cx="12" cy="8" r="6" />
              <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
            </svg>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Transforming Agriculture Across India
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real numbers, real impact. See how DigiShivar AI is making a
            difference in the lives of farmers and agricultural communities.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Farmers Empowered */}
          <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 group-hover:bg-white/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="lucide lucide-users h-8 w-8 text-white group-hover:animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                10,000+
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                Farmers Empowered
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                Active users across India
              </p>
            </div>
          </div>

          {/* Villages Covered */}
          <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 group-hover:bg-white/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="lucide lucide-map-pin h-8 w-8 text-white group-hover:animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                500+
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                Villages Covered
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                Across Maharashtra &amp; beyond
              </p>
            </div>
          </div>

          {/* Queries Answered */}
          <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-6 group-hover:bg-white/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="lucide lucide-message-circle h-8 w-8 text-white group-hover:animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                50,000+
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                Queries Answered
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                AI-powered farming advice
              </p>
            </div>
          </div>

          {/* Yield Improvement */}
          <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-100 hover:border-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mx-auto mb-6 group-hover:bg-white/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="lucide lucide-trending-up h-8 w-8 text-white group-hover:animate-bounce"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </div>
              <div className="text-4xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                25%
              </div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-white transition-colors duration-300 mb-2">
                Yield Improvement
              </h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 transition-colors duration-300">
                Average increase reported
              </p>
            </div>
          </div>
        </div>

        {/* Growing Every Day */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 border border-green-100">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="lucide lucide-zap h-6 w-6 text-green-600 animate-pulse"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <h3 className="text-2xl font-bold text-gray-900">
                Growing Every Day
              </h3>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="lucide lucide-zap h-6 w-6 text-green-600 animate-pulse"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Our AI-powered platform continues to expand its reach, helping
              more farmers make informed decisions, increase productivity, and
              adopt sustainable farming practices. Join our growing community of
              successful farmers who trust DigiShivar AI for their agricultural
              needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transforming;
