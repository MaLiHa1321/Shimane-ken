// src/components/Arigato.jsx
import React, { useState, useEffect } from 'react';

const Arigato = () => {
  const [characters, setCharacters] = useState([]);
  const [showHeart, setShowHeart] = useState(false);
  const [showText, setShowText] = useState(false);
  
  const japaneseText = "ありがとうございます";
  const englishText = "Thank You";

  // Split text into individual characters for animation
  useEffect(() => {
    const chars = japaneseText.split('').map((char, index) => ({
      char,
      id: index,
      delay: index * 100,
      isVisible: false
    }));
    setCharacters(chars);

    // Animate characters one by one
    chars.forEach((char, index) => {
      setTimeout(() => {
        setCharacters(prev => prev.map(c => 
          c.id === char.id ? {...c, isVisible: true} : c
        ));
      }, char.delay);
    });

    // Show heart after text animation
    setTimeout(() => setShowHeart(true), chars.length * 100 + 500);
    setTimeout(() => setShowText(true), chars.length * 100 + 1000);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-purple-900/60 to-indigo-900/70 z-10"></div>
        <img 
          src="https://images.pexels.com/photos/1112186/pexels-photo-1112186.jpeg?auto=compress&cs=tinysrgb&w=3000&q=80"
          alt="Japanese landscape"
          className="w-full h-full object-cover"
        />
        
        {/* Animated floating elements */}
        <div className="absolute top-1/4 left-1/4 animate-float text-3xl opacity-20">🌸</div>
        <div className="absolute top-1/3 right-1/3 animate-float text-4xl opacity-25" style={{ animationDelay: '1s' }}>🍁</div>
        <div className="absolute bottom-1/3 left-1/3 animate-float text-2xl opacity-15" style={{ animationDelay: '2s' }}>🎐</div>
        <div className="absolute bottom-1/4 right-1/4 animate-float text-3xl opacity-30" style={{ animationDelay: '1.5s' }}>🎎</div>
        
        {/* Glowing particles */}
        <div className="absolute top-10 left-10 w-4 h-4 bg-pink-400/30 rounded-full animate-ping"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-purple-400/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-20 left-20 w-5 h-5 bg-blue-400/30 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 py-12">
        {/* Japanese Text - Character by character animation */}
        <div className="mb-8">
          <div className="flex justify-center items-center flex-wrap gap-2 mb-6">
            {characters.map((char) => (
              <span
                key={char.id}
                className={`inline-block text-5xl md:text-6xl lg:text-7xl font-bold text-white transform transition-all duration-500 ${
                  char.isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-4'
                } hover:scale-110 hover:text-pink-200 transition-transform cursor-pointer`}
                style={{ transitionDelay: `${char.delay}ms` }}
              >
                {char.char}
              </span>
            ))}
          </div>
        </div>

        {/* Heart Animation */}
        {/* <div className={`mb-8 transition-all duration-1000 ${showHeart ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="text-6xl animate-pulse-slow">
            ❤️
          </div>
        </div> */}

        {/* English Text */}
        <div className={`transition-all duration-1000 ${showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h2 className="text-2xl md:text-3xl text-gray-200 font-light tracking-widest mb-4">
            {englishText.split('').map((letter, index) => (
              <span
                key={index}
                className="inline-block animate-bounce"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {letter}
              </span>
            ))}
          </h2>
          
          <p className="text-lg text-gray-300 mb-8 animate-fadeIn">
            For Visiting Shimane
          </p>
        </div>

        {/* Subtitle with animation */}
        <div className={`mt-12 transition-all duration-1000 delay-1000 ${showText ? 'opacity-100' : 'opacity-0'}`}>
          <div className="inline-block px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <p className="text-sm text-gray-300">
              島根県へようこそ • Welcome to Shimane
            </p>
          </div>
        </div>

        {/* Return Home Button */}
        <div className={`mt-16 transition-all duration-1000 delay-1500 ${showText ? 'opacity-100' : 'opacity-0'}`}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center px-8 py-3 bg-white/15 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white/25 transition-all duration-300"
          >
            <span className="mr-3 group-hover:-translate-x-2 transition-transform duration-300">←</span>
            <span>Return to Home</span>
            <span className="ml-3 group-hover:translate-x-2 transition-transform duration-300">→</span>
          </a>
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
        <svg 
          className="relative w-full h-24"
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
            opacity=".25" 
            className="fill-current text-white/10"
          ></path>
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" 
            opacity=".5" 
            className="fill-current text-white/15"
          ></path>
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" 
            className="fill-current text-white/20"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Arigato;