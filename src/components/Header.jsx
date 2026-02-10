// src/components/Header.jsx
import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { en: 'Location', jp: '場所 (ばしょ)', icon: '📍' },
    { en: 'Information', jp: '情報 (じょうほう)', icon: '📊' },
    { en: 'Attractions', jp: '観光 (かんこう)', icon: '🏯' },
      { en: 'Food', jp: '食べ物 (たべもの)', icon: '🍜' },
    { en: 'Culture', jp: '文化 (ぶんか)', icon: '🎎' },
  
    // { en: 'Anime/History', jp: 'アニメ/歴史', icon: '🎬' },
    //  { en: 'Seasons', jp: '季節 (きせつ)', icon: '🌸' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg">
      <div className="container mx-auto px-2 py-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">島</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                島根県 <span className="text-lg font-normal text-gray-600">Shimane-ken</span>
              </h1>
              <p className="text-xs text-gray-500">Land of Ancient Gods</p>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-2">
            {navItems.map((item, index) => (
              <a 
                key={index}
                href={`#${item.en.toLowerCase()}`}
                className="flex flex-col items-center p-3 rounded-lg hover:bg-blue-50 transition-all duration-300 min-w-20"
              >
                <span className="text-base mb-1">{item.icon}</span>
                <span className="text-xs font-semibold text-gray-700">{item.en}</span>
                <span className="text-xs text-gray-500">{item.jp}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 animate-fadeIn">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.en.toLowerCase()}`}
                  className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="text-lg mr-3">{item.icon}</span>
                  <div>
                    <span className="text-sm font-medium text-gray-800">{item.en}</span>
                    <span className="block text-xs text-gray-600">{item.jp}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;