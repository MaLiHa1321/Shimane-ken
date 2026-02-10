// src/components/AnimeHistory.jsx
import React from 'react';

const AnimeHistory = () => {
  const animeConnections = [
    {
      title: 'The Tale of the Princess Kaguya',
      connection: 'Based on Japanese folklore originating from Shimane region',
      studio: 'Studio Ghibli',
      year: '2013',
      image: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0b/The_Tale_of_the_Princess_Kaguya_%28poster%29.jpg/220px-The_Tale_of_the_Princess_Kaguya_%28poster%29.jpg'
    },
    {
      title: 'Various Video Games',
      connection: 'Izumo Taisha appears in games like Persona series and Fate/Grand Order',
      studio: 'Multiple developers',
      year: 'Various',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Manga & Literature',
      connection: 'Shimane mythology inspires many manga and light novels',
      studio: 'Various authors',
      year: 'Ongoing',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const historicalTimeline = [
    {
      period: 'Ancient Era (Before 7th Century)',
      event: 'Birthplace of Japanese Mythology',
      description: 'Many stories from Kojiki and Nihon Shoki originate in Shimane',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Kojiki.jpg/220px-Kojiki.jpg'
    },
    {
      period: 'Edo Period (1603-1868)',
      event: 'Matsue Castle Construction',
      description: 'Built in 1611, one of Japan\'s few remaining original castles',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Matsue_Castle_20101130.jpg/220px-Matsue_Castle_20101130.jpg'
    },
    {
      period: 'Modern Era (2007)',
      event: 'UNESCO World Heritage Recognition',
      description: 'Iwami Ginzan Silver Mine designated as World Heritage site',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Iwami_Ginzan_World_Heritage.jpg/220px-Iwami_Ginzan_World_Heritage.jpg'
    }
  ];

  return (
    <section id="anime/history" className="py-16 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">🎬</span>
          アニメと歴史 <span className="text-2xl text-gray-600">Anime & History</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover Shimane's rich historical legacy and modern pop culture connections
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        <div className="animate-slideInLeft">
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-xl p-8 h-full">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-3xl mr-3">📺</span> Anime & Pop Culture Connections
            </h3>
            
            <div className="space-y-6">
              {animeConnections.map((anime, index) => (
                <div 
                  key={index}
                  className="bg-white/80 rounded-xl p-5 hover:shadow-lg transition-all duration-300 transform hover:scale-102"
                >
                  <div className="flex gap-4">
                    <div className="w-1/4 flex-shrink-0">
                      <img 
                        src={anime.image}
                        alt={anime.title}
                        className="w-full h-auto rounded-lg"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-gray-800 text-lg">{anime.title}</h4>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                          {anime.year}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-2">{anime.connection}</p>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Studio/Developer:</span> {anime.studio}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-white/50 rounded-xl">
              <h4 className="font-bold text-gray-800 mb-2">Cultural Impact</h4>
              <p className="text-gray-700">
                Shimane's rich mythology has inspired countless stories, games, 
                and anime throughout Japanese pop culture, serving as a backdrop 
                for both historical and fantasy narratives.
                <span className="block text-gray-600 text-sm mt-1">
                  島根の神話は多くの物語の源になっています
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="animate-slideInRight">
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl shadow-xl p-8 h-full">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-3xl mr-3">📜</span> Historical Timeline
            </h3>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-purple-400"></div>
              
              <div className="space-y-8 ml-12">
                {historicalTimeline.map((event, index) => (
                  <div key={index} className="relative">
                    {/* Timeline dot */}
                    <div className="absolute -left-11 top-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg"></div>
                    
                    <div className="bg-white rounded-xl shadow-sm p-5 transform hover:scale-102 transition-transform duration-300">
                      <div className="flex gap-4">
                        <div className="w-1/4 flex-shrink-0">
                          <img 
                            src={event.image}
                            alt={event.event}
                            className="w-full h-auto rounded-lg"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-2">
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                              {event.period}
                            </span>
                          </div>
                          <h4 className="font-bold text-gray-800 text-lg mb-2">{event.event}</h4>
                          <p className="text-gray-700">{event.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 bg-white/50 rounded-xl">
              <h4 className="font-bold text-gray-800 mb-2">Archaeological Significance</h4>
              <p className="text-gray-700">
                Shimane has numerous archaeological sites dating back to the Jomon period 
                (14,000–300 BCE), making it one of the cradles of Japanese civilization.
                <span className="block text-gray-600 text-sm mt-1">
                  縄文時代からの遺跡が多数存在します
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-xl p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-3">🎮</span> Gaming Connections
            </h3>
            <div className="space-y-4">
              <div className="bg-white/70 p-4 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-2">Persona Series</h4>
                <p className="text-gray-700">
                  Features Izumo Taisha as a location and references Shimane mythology
                </p>
              </div>
              <div className="bg-white/70 p-4 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-2">Fate/Grand Order</h4>
                <p className="text-gray-700">
                  Includes characters and stories based on Shimane's mythological figures
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-3">🏛️</span> Historical Sites
            </h3>
            <div className="space-y-4">
              <div className="bg-white/70 p-4 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-2">Ancient Burial Mounds</h4>
                <p className="text-gray-700">
                  Numerous kofun (ancient tombs) dating to the 3rd-7th centuries
                </p>
              </div>
              <div className="bg-white/70 p-4 rounded-xl">
                <h4 className="font-bold text-gray-800 mb-2">Samurai Residences</h4>
                <p className="text-gray-700">
                  Well-preserved samurai houses in Matsue and Izumo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnimeHistory;