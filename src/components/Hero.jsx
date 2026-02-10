// src/components/Hero.jsx
import React from 'react';
import izumoImage from '../assets/images.jfif';

const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      {/* Background Image with Light Gradient Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-700/40 via-gray-600/30 to-gray-700/40 z-10"></div>
        <img 
          src="https://i.ibb.co.com/sp862Kcn/fs-1507663877-0.jpg"
          alt="Shimane landscape with mountains and lake"
          className="w-full h-full object-cover brightness-110"
          loading="eager"
          decoding="async"
        />
      </div>
      
      <div className="relative z-20 container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          {/* Left Column - Text Content */}
          <div className="w-full lg:w-1/2 animate-slideInLeft">
            <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-white/30 shadow-2xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight drop-shadow-xl">
                島根県
                <span className="block text-xl md:text-2xl text-gray-100 mt-4">
                  Welcome to Shimane
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-100  mb-10 drop-shadow-lg">
                神話と歴史が息づく日本の原風景<br />
                Where Japanese myths, history, and nature converge
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="bg-white/25 backdrop-blur-sm p-5 rounded-xl shadow-xl animate-pulse-slow border border-white/30 flex-1">
                  <div className="text-sm text-gray-100  mb-2">Known as</div>
                  <div className="font-bold text-gray-100  text-lg">"Land of the Gods"</div>
                  <div className="text-sm text-gray-200 mt-2">神々の国 (かみがみのくに)</div>
                </div>
                
               
              </div>
            </div>
          </div>
          
          {/* Right Column - Images */}
          {/* <div className="w-full lg:w-1/2 animate-slideInRight">
            <div className="flex flex-col space-y-6">
              <div className="flex items-center space-x-6">
                <div className="flex-1 h-64 overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="relative h-full">
                    <img 
                      src={izumoImage}
                      alt="Izumo Taisha Grand Shrine"
                      className="w-full h-full object-cover brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-800/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <span className="text-white font-bold text-lg drop-shadow-lg">Izumo Taisha</span>
                      <p className="text-gray-200 text-sm">Ancient Shinto Shrine</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 h-64 overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="relative h-full">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Matsue_Castle_20101130.jpg/800px-Matsue_Castle_20101130.jpg"
                      alt="Matsue Castle"
                      className="w-full h-full object-cover brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-800/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <span className="text-white font-bold text-lg drop-shadow-lg">Matsue Castle</span>
                      <p className="text-gray-200 text-sm">Historic Samurai Fortress</p>
                    </div>
                  </div>
                </div>
              </div>
              
         
              <div className="flex items-center space-x-6">
                <div className="flex-1 h-52 overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="relative h-full">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Lake_Shinji.jpg/800px-Lake_Shinji.jpg"
                      alt="Lake Shinji"
                      className="w-full h-full object-cover brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-800/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <span className="text-white font-bold text-base drop-shadow-lg">Lake Shinji</span>
                      <p className="text-gray-200 text-xs">Famous Sunset Views</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 h-52 overflow-hidden rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500">
                  <div className="relative h-full">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Iwami_Ginzan_World_Heritage.jpg/800px-Iwami_Ginzan_World_Heritage.jpg"
                      alt="Iwami Ginzan Silver Mine"
                      className="w-full h-full object-cover brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-800/30 to-transparent"></div>
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <span className="text-white font-bold text-base drop-shadow-lg">Iwami Ginzan</span>
                      <p className="text-gray-200 text-xs">UNESCO World Heritage</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center">
          <div className="text-white text-xl mb-2">↓</div>
          <div className="text-gray-200 text-sm font-medium bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            Scroll to explore more
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;