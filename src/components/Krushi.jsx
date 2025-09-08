import React from "react";

const KrushiDoctor = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-red-600 p-3 rounded-full">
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
                className="lucide lucide-stethoscope h-8 w-8 text-white"
              >
                <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path>
                <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path>
                <circle cx="20" cy="10" r="2"></circle>
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Krushi Doctor - AI Pest & Disease Diagnosis
          </h2>
          <p className="text-gray-600">
            Upload crop images for automatic crop identification and health analysis
          </p>
          <div className="flex items-center justify-center space-x-2 mt-2">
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
              className="lucide lucide-sparkles h-4 w-4 text-purple-500"
            >
              <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path>
              <path d="M5 3v4"></path>
              <path d="M19 17v4"></path>
              <path d="M3 5h4"></path>
              <path d="M17 19h4"></path>
            </svg>
            <span className="text-sm text-purple-600 font-medium">
              Auto-detects crop type and severity
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              {/* Tabs */}
              <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
                <button className="flex-1 py-2 px-4 rounded-md font-medium transition-colors bg-white text-red-600 shadow-sm flex items-center justify-center gap-2">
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
                    className="lucide lucide-upload h-4 w-4"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" x2="12" y1="3" y2="15"></line>
                  </svg>
                  AI Image Analysis
                </button>
                <button className="flex-1 py-2 px-4 rounded-md font-medium transition-colors text-gray-600 hover:text-red-600 flex items-center justify-center gap-2">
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
                    className="lucide lucide-search h-4 w-4"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </svg>
                  Describe Symptoms
                </button>
              </div>

              {/* Upload Section */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-red-400 transition-colors">
                <div className="space-y-4">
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
                    className="lucide lucide-camera h-16 w-16 text-gray-400 mx-auto"
                  >
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
                    <circle cx="12" cy="13" r="3"></circle>
                  </svg>
                  <div>
                    <p className="text-lg font-medium text-gray-900 mb-2">
                      Upload crop image for AI diagnosis
                    </p>
                    <p className="text-gray-600 mb-2">
                      AI will automatically identify the crop and analyze health
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      Supported formats: JPG, PNG, WebP (Max 5MB)
                    </p>
                    <label className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors cursor-pointer">
                      Choose File
                      <input type="file" accept="image/*" className="hidden" />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Pests */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Common Pests</h3>
              <div className="space-y-4">
                {[
                  {
                    name: "Bollworm",
                    crops: "Cotton, Tomato, Chilli",
                    severity: "High",
                    season: "Kharif",
                  },
                  {
                    name: "Aphids",
                    crops: "Wheat, Mustard, Pea",
                    severity: "Medium",
                    season: "Rabi",
                  },
                  {
                    name: "Stem Borer",
                    crops: "Rice, Sugarcane",
                    severity: "High",
                    season: "Kharif",
                  },
                  {
                    name: "Leaf Miner",
                    crops: "Tomato, Bean, Cucumber",
                    severity: "Medium",
                    season: "All seasons",
                  },
                  {
                    name: "Whitefly",
                    crops: "Cotton, Tomato, Okra",
                    severity: "High",
                    season: "All seasons",
                  },
                  {
                    name: "Thrips",
                    crops: "Onion, Chilli, Cotton",
                    severity: "Medium",
                    season: "Summer",
                  },
                ].map((pest, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-red-50 cursor-pointer transition-all duration-200 border border-transparent hover:border-red-200 hover:shadow-md transform hover:scale-105"
                  >
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center hover:bg-red-200 transition-colors">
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
                        className="lucide lucide-stethoscope h-6 w-6 text-red-600"
                      >
                        <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"></path>
                        <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"></path>
                        <circle cx="20" cy="10" r="2"></circle>
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 hover:text-red-700 transition-colors">
                        {pest.name}
                      </h4>
                      <p className="text-sm text-gray-600">{pest.crops}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            pest.severity === "High" ? "text-red-600 bg-red-100" : "text-yellow-600 bg-yellow-100"
                          }`}
                        >
                          {pest.severity}
                        </span>
                        <span className="text-xs text-gray-500">{pest.season}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-700 text-center">
                  💡 <strong>Tip:</strong> Click on any pest above to auto-fill symptoms and get instant
                  diagnosis
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KrushiDoctor;
