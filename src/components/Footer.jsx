// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Brand/Logo */}
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">島</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">
                島根県 <span className="text-blue-300">Shimane</span>
              </h3>
              <p className="text-gray-400 text-xs">Land of Ancient Gods</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm mb-2">
              © {new Date().getFullYear()} Shimane Prefecture Tourism
            </p>
            <p className="text-gray-500 text-xs">
             © 2026 Maliha. All rights reserved.
            </p>
          </div>
        </div>

        {/* Simple divider */}
        <div className="mt-6 pt-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-500 text-sm">
              日本の神話と歴史の心臓部 • The Heartland of Japanese Mythology & History
            </div>
            <div className="mt-2 md:mt-0">
              <a 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                ↑ Back to Top
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;