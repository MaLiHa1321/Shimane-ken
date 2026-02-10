// src/components/Location.jsx
import React from 'react';

const Location = () => {
  const neighboringPrefectures = [
    { 
      name: 'Hiroshima', 
      jp: '広島県 (ひろしまけん)', 
      direction: 'East',
      image: 'https://i.ibb.co.com/pBRhV16t/images-hiroshima.png'
    },
    { 
      name: 'Yamaguchi', 
      jp: '山口県 (やまぐちけん)', 
      direction: 'Southwest',
      image: 'https://i.ibb.co.com/vx5PvYKt/licensed-image.png'
    },
    { 
      name: 'Tottori', 
      jp: '鳥取県 (とっとりけん)', 
      direction: 'East',
      image: 'https://i.ibb.co.com/39h0mNyt/download1.png'
    }
  ];

  return (
    <section id="location" className="py-16 px-12 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">📍</span> 
          地理 <span className="text-2xl text-gray-600">Geography (ちり)</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Located in the Chugoku region of western Honshu, facing the Sea of Japan
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="animate-slideInLeft">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="mr-3">🗺️</span> Geographic Location
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-xl">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-xl">🏝️</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Region & Position</h4>
                  <p className="text-gray-700">Chugoku Region, Western Honshu Island</p>
                  <p className="text-gray-600 text-sm mt-1">中国地方 (ちゅうごくちほう), 本州西部 (ほんしゅうせいぶ)</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 text-xl">🌊</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Coastline</h4>
                  <p className="text-gray-700">Faces the Sea of Japan with 1,247km coastline</p>
                  <p className="text-gray-600 text-sm mt-1">日本海 (にほんかい) に面しています</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xl font-bold text-gray-800 mb-4">Neighboring Prefectures</h4>
              <div className="space-y-4">
                {neighboringPrefectures.map((pref, index) => (
                  <div 
                    key={index}
                    className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-all duration-300"
                  >
                    <img 
                      src={pref.image}
                      alt={pref.name}
                      className="w-16 h-16 object-cover rounded-lg mr-4"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="flex-grow">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-bold text-gray-800 text-lg">{pref.name}</span>
                          <span className="block text-gray-600">{pref.jp}</span>
                        </div>
                        <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">
                          {pref.direction}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="animate-slideInRight">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl p-6 h-full flex flex-col items-center justify-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Map & Area</h3>
            
            <div className="relative bg-white rounded-xl p-4 mb-6">
              <img 
                src="https://i.ibb.co.com/DDDGJcLR/68622a229bafa6ba45560953-staticmap.webp"
                alt="Shimane Prefecture location in Japan map"
                className="w-full h-auto rounded-lg"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-lg font-bold">
                Shimane
              </div>
            </div>

            
           
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;