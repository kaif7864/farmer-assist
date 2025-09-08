import React from "react";

export default function WeatherDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Current Weather Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden animate-pulse-glow">
          <div className="weather-card-header bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 p-6 text-white animate-gradient-shift relative">
            <div className="absolute inset-0 weather-effect-sunny"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 animate-float">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="lucide lucide-map-pin h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <div>
                    <h3 className="text-2xl font-bold">Roorkee, Uttarakhand</h3>
                    <p className="text-blue-100">Current Conditions</p>
                  </div>
                </div>
                <div
                  className="text-right animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="text-4xl font-bold">31°C</div>
                  <div className="text-blue-100 capitalize">broken clouds</div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-blue-400/30">
                <div className="flex items-center space-x-2 text-sm text-blue-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="lucide lucide-navigation h-4 w-4 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                  </svg>
                  <span>Using your current location</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-blue-100">
                  <span>Last updated: 12:13 pm</span>
                  <button
                    className="p-1 hover:bg-white/20 rounded-full transition-colors disabled:opacity-50 hover:scale-110 transform duration-200"
                    title="Refresh weather data"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="lucide lucide-refresh-cw h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
                      <path d="M21 3v5h-5"></path>
                      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
                      <path d="M8 16H3v5"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Weather Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="flex items-center space-x-6 mb-8">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-6 rounded-2xl animate-float">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="lucide lucide-sun h-16 w-16 text-yellow-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="4"></circle>
                      <path d="M12 2v2"></path>
                      <path d="M12 20v2"></path>
                      <path d="m4.93 4.93 1.41 1.41"></path>
                      <path d="m17.66 17.66 1.41 1.41"></path>
                      <path d="M2 12h2"></path>
                      <path d="M20 12h2"></path>
                      <path d="m6.34 17.66-1.41 1.41"></path>
                      <path d="m19.07 4.93-1.41 1.41"></path>
                    </svg>
                  </div>
                  <div>
                    <div className="text-5xl font-bold text-gray-900 mb-2">
                      31°C
                    </div>
                    <div className="text-lg text-gray-600 capitalize mb-1">
                      broken clouds
                    </div>
                    <div className="text-sm text-gray-500">Feels like 37°C</div>
                  </div>
                </div>
              </div>

              {/* Farming Recommendations */}
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="lucide lucide-activity h-6 w-6 text-green-600 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                  </svg>
                  Farming Recommendations
                </h4>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  <div className="border-l-4 p-4 rounded-r-lg border-l-green-500 bg-green-50 transition-all hover:shadow-md hover:scale-102 transform duration-200">
                    <div className="flex items-start space-x-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="lucide lucide-check-circle h-5 w-5 text-green-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <path d="m9 11 3 3L22 4"></path>
                      </svg>
                      <div className="flex-1">
                        <h5 className="font-semibold text-gray-900 mb-1">
                          Optimal growing conditions
                        </h5>
                        <p className="text-sm text-gray-700 mb-2">
                          Temperature range is ideal for most farming activities
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 flex items-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="lucide lucide-activity h-3 w-3 mr-1"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
                            </svg>
                            Continue regular operations
                          </span>
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            low priority
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Farming Recommendations End */}
            </div>
          </div>
        </div>

        {/* 5-Day Forecast Section */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="lucide lucide-trending-up h-7 w-7 text-blue-600 mr-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
              5-Day Weather Forecast
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Example Day */}
            <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 transform hover:scale-105 border border-gray-200 hover:border-blue-300 hover:shadow-lg">
              <div className="font-bold text-gray-900 mb-3 text-lg">Today</div>
              <div
                className="flex justify-center mb-4 animate-float"
                style={{ animationDelay: "0s" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="lucide lucide-cloud-rain h-12 w-12 text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path>
                  <path d="M16 14v6"></path>
                  <path d="M8 14v6"></path>
                  <path d="M12 16v6"></path>
                </svg>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">32°</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-sm text-gray-600">31°</span>
                </div>
              </div>
            </div>
            {/* Example Day End */}
          </div>
        </div>
      </div>
    </div>
  );
}
