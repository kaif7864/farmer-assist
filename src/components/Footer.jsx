import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* DigiShivar AI Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                {/* Sprout Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 20h10" />
                  <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                  <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                  <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">DigiShivar AI</h3>
                <p className="text-sm text-gray-400">
                  Smart Agriculture Assistant
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering farmers with AI-driven insights, real-time support, and
              sustainable farming solutions across India.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/AmhiKastkar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-facebook h-5 w-5" />
              </a>
              <a
                href="https://twitter.com/AmhiKastkar1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-twitter h-5 w-5" />
              </a>
              <a
                href="https://www.youtube.com/@AmhiKastkar?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-youtube h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/AmhiKastkar1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-instagram h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/digishivar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <i className="fab fa-linkedin h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                "Crop Advisory",
                "Weather Updates",
                "Krushi Doctor",
                "YouTube Videos",
                "About Us",
                "Contact & Partnership",
              ].map((item, idx) => (
                <li key={idx}>
                  <button className="flex items-center space-x-2 text-gray-300 hover:text-white text-sm transition-colors text-left group">
                    <span>{item}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Powered By */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Powered By</h4>
            <div className="space-y-4">
              <a
                href="https://bolt.new/"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors">
                  <img
                    src="https://raw.githubusercontent.com/kickiniteasy/bolt-hackathon-badge/refs/heads/main/src/public/bolt-badge/black_circle_360x360/black_circle_360x360.webp"
                    alt="Bolt.new"
                    className="w-8 h-8 rounded-full group-hover:scale-110 transition-transform"
                  />
                  <div>
                    <div className="text-white font-medium text-sm">Bolt.new</div>
                    <div className="text-gray-400 text-xs">
                      AI-Powered Development
                    </div>
                  </div>
                </div>
              </a>
              <div className="text-gray-400 text-xs">
                Built with cutting-edge AI technology for rapid development and
                deployment.
              </div>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-green-500">💬</span>
                <a
                  href="https://www.amhikastkar.com/join"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 text-sm hover:text-white transition-colors"
                >
                  Join WhatsApp Group
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-500">📧</span>
                <a
                  href="mailto:support@digishivar.in"
                  className="text-gray-300 text-sm hover:text-white transition-colors"
                >
                  support@digishivar.in
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-green-500">📍</span>
                <div className="text-gray-300 text-sm">
                  <a
                    href="https://g.co/kgs/HBSZup2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors hover:underline"
                  >
                    Amhi Kastkar® <br />
                    Yavatmal, Maharashtra
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <h5 className="font-medium mb-2">Available in</h5>
              <div className="flex space-x-2 text-sm text-gray-400">
                <span>हिंदी</span>
                <span>•</span>
                <span>मराठी</span>
                <span>•</span>
                <span>English</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2025 DigiShivar AI. Built for farmers, by{" "}
              <a
                href="https://www.youtube.com/@AmhiKastkar?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 font-medium hover:text-green-300 transition-colors"
              >
                Amhi Kastkar®
              </a>
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-4 md:mt-0">
              <button className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-white text-sm transition-colors">
                Data Protection
              </button>
              <button className="text-gray-400 hover:text-white text-sm transition-colors">
                AI Disclaimer
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
