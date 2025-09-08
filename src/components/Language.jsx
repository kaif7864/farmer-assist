import React from "react";
import { useNavigate } from "react-router-dom";

const Language = () => {
  const navigate = useNavigate();

  const handleLanguageSelect = (lang) => {
    // Navigate to AI Assistant page with language info
    navigate("/ai-assistant", { state: { language: lang } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 p-8 text-white text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                {/* Language SVG */}
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-2">Choose Your Language</h2>
            <p className="text-white/90">अपनी भाषा चुनें | तुमची भाषा निवडा</p>
          </div>

          {/* Language Buttons */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* English */}
              <button
                onClick={() => handleLanguageSelect("english")}
                className="group bg-gradient-to-br from-gray-50 to-gray-100 hover:from-green-50 hover:to-emerald-50 border-2 border-gray-200 hover:border-green-300 rounded-2xl p-8 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <div className="text-4xl mb-4">🇺🇸</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 mb-2">English</h3>
                <div className="text-sm text-gray-600 group-hover:text-green-600">English Language</div>
              </button>

              {/* Hindi */}
              <button
                onClick={() => handleLanguageSelect("hindi")}
                className="group bg-gradient-to-br from-gray-50 to-gray-100 hover:from-green-50 hover:to-emerald-50 border-2 border-gray-200 hover:border-green-300 rounded-2xl p-8 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <div className="text-4xl mb-4">🇮🇳</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 mb-2">हिंदी</h3>
                <div className="text-sm text-gray-600 group-hover:text-green-600">हिंदी भाषा</div>
              </button>

              {/* Marathi */}
              <button
                onClick={() => handleLanguageSelect("marathi")}
                className="group bg-gradient-to-br from-gray-50 to-gray-100 hover:from-green-50 hover:to-emerald-50 border-2 border-gray-200 hover:border-green-300 rounded-2xl p-8 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                <div className="text-4xl mb-4">🇮🇳</div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-700 mb-2">मराठी</h3>
                <div className="text-sm text-gray-600 group-hover:text-green-600">मराठी भाषा</div>
              </button>
            </div>

            {/* Footer Note */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 text-sm">
                You can change the language anytime during the conversation
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Language;
