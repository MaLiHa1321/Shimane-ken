// src/components/Seasons.jsx
import React from 'react';

const Seasons = () => {
  const seasonsData = [
    {
      name: 'Spring',
      japanese: '春',
      hiragana: 'はる',
      period: 'March - May',
      temperature: '10°C - 20°C',
      description: 'Cherry blossom season transforms Shimane into a pink wonderland',
      highlight: 'Cherry Blossom Viewing (Hanami)',
      bestActivities: [
        'Cherry blossom festivals',
        'Temple visits',
        'Spring hiking',
        'Photography tours'
      ],
      festivals: [
        'Matsue Castle Cherry Blossom Festival',
        'Izumo Taisha Spring Festival'
      ],
      image: 'https://images.pexels.com/photos/931007/pexels-photo-931007.jpeg',
      color: 'from-pink-100 to-pink-50',
      icon: '🌸',
      tips: [
        'Visit in early April for peak blooms',
        'Bring a picnic mat for hanami parties',
        'Try sakura-flavored treats'
      ]
    },
    {
      name: 'Summer',
      japanese: '夏',
      hiragana: 'なつ',
      period: 'June - August',
      temperature: '22°C - 30°C',
      description: 'Vibrant festivals, fireworks, and coastal activities',
      highlight: 'Matsue Suitourou Lantern Festival',
      bestActivities: [
        'Beach visits',
        'Fireworks festivals',
        'Summer festivals',
        'Lake swimming'
      ],
      festivals: [
        'Matsue Suitourou (August)',
        'Gion Festival celebrations',
        'Fireworks displays'
      ],
      image: 'https://images.pexels.com/photos/2876511/pexels-photo-2876511.jpeg',
      color: 'from-blue-100 to-cyan-50',
      icon: '☀️',
      tips: [
        'Stay hydrated in summer heat',
        'Wear light clothing',
        'Join evening festivals'
      ]
    },
    {
      name: 'Autumn',
      japanese: '秋',
      hiragana: 'あき',
      period: 'September - November',
      temperature: '12°C - 22°C',
      description: 'Brilliant fall foliage and traditional Kagura performances',
      highlight: 'Autumn Leaves & Kagura Performances',
      bestActivities: [
        'Autumn leaf viewing',
        'Kagura performances',
        'Harvest festivals',
        'Mountain hiking'
      ],
      festivals: [
        'Izumo Kagura performances',
        'Autumn harvest festivals',
        'Moon viewing events'
      ],
      image: 'https://images.pexels.com/photos/884596/pexels-photo-884596.jpeg',
      color: 'from-orange-100 to-amber-50',
      icon: '🍁',
      tips: [
        'Visit in late October for best foliage',
        'Layer clothing for changing temperatures',
        'Try seasonal autumn foods'
      ]
    },
    {
      name: 'Winter',
      japanese: '冬',
      hiragana: 'ふゆ',
      period: 'December - February',
      temperature: '0°C - 8°C',
      description: 'Snow-covered landscapes create a serene, quiet beauty',
      highlight: 'Snowy Temples & Quiet Beauty',
      bestActivities: [
        'Snow viewing',
        'Onsen (hot spring) visits',
        'Temple visits in snow',
        'Winter photography'
      ],
      festivals: [
        'New Year celebrations',
        'Snow festivals',
        'Winter illumination events'
      ],
      image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg',
      color: 'from-blue-50 to-indigo-50',
      icon: '❄️',
      tips: [
        'Dress warmly with layers',
        'Visit onsens to stay warm',
        'Enjoy winter seafood'
      ]
    }
  ];

  const weatherInfo = {
    averageRainfall: '1800mm annually',
    bestTravelTime: 'Spring (April) & Autumn (October)',
    climateType: 'Humid subtropical with four distinct seasons',
    uniqueFeature: 'Heavy snowfall on Sea of Japan coast'
  };

  return (
    <section id="seasons" className="py-16 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">🌸❄️</span>
          季節と気候 <span className="text-2xl text-gray-600">Climate & Seasons</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience Shimane's four distinct seasons, each offering unique beauty and activities
        </p>
      </div>

      {/* Weather Overview */}
      <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl shadow-lg p-8 mb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl text-blue-600 mb-2">🌡️</div>
            <h4 className="font-bold text-gray-800">Climate Type</h4>
            <p className="text-gray-600 text-sm">{weatherInfo.climateType}</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl text-blue-600 mb-2">💧</div>
            <h4 className="font-bold text-gray-800">Annual Rainfall</h4>
            <p className="text-gray-600 text-sm">{weatherInfo.averageRainfall}</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl text-blue-600 mb-2">⭐</div>
            <h4 className="font-bold text-gray-800">Best Travel Time</h4>
            <p className="text-gray-600 text-sm">{weatherInfo.bestTravelTime}</p>
          </div>
          
          <div className="text-center">
            <div className="text-3xl text-blue-600 mb-2">🌨️</div>
            <h4 className="font-bold text-gray-800">Unique Feature</h4>
            <p className="text-gray-600 text-sm">{weatherInfo.uniqueFeature}</p>
          </div>
        </div>
      </div>

      {/* Seasons Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {seasonsData.map((season, index) => (
          <div 
            key={index}
            className={`bg-gradient-to-br ${season.color} rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-500 animate-slideInUp`}
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Season Header */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-4xl mr-3">{season.icon}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">{season.name}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-700">{season.japanese}</span>
                      <span className="text-gray-600 text-sm">({season.hiragana})</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-800">{season.period}</div>
                  <div className="text-sm text-gray-600">{season.temperature}</div>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6">{season.description}</p>
            </div>

            {/* Season Image */}
            <div className="h-48 overflow-hidden">
              <img 
                src={season.image}
                alt={`${season.name} in Shimane`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Season Details */}
            <div className="p-6">
              <div className="mb-6">
                <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                  <span className="mr-2">⭐</span> Season Highlight
                </h4>
                <div className="bg-white/50 p-3 rounded-lg">
                  <p className="text-gray-800 font-medium">{season.highlight}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <h4 className="font-bold text-gray-800 mb-2 text-sm">Best Activities</h4>
                  <ul className="space-y-1">
                    {season.bestActivities.slice(0, 3).map((activity, idx) => (
                      <li key={idx} className="text-gray-700 text-sm flex items-center">
                        <span className="text-green-500 mr-1">•</span> {activity}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-bold text-gray-800 mb-2 text-sm">Festivals & Events</h4>
                  <ul className="space-y-1">
                    {season.festivals.map((festival, idx) => (
                      <li key={idx} className="text-gray-700 text-sm flex items-center">
                        <span className="text-orange-500 mr-1">•</span> {festival}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Travel Tips */}
              <div className="bg-white/70 rounded-lg p-4">
                <h4 className="font-bold text-gray-800 mb-2 text-sm flex items-center">
                  <span className="mr-2">💡</span> Travel Tips
                </h4>
                <ul className="space-y-1">
                  {season.tips.map((tip, idx) => (
                    <li key={idx} className="text-gray-600 text-sm">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Seasonal Comparison */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-3xl mr-3">📊</span> Seasonal Comparison Guide
        </h3>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 text-left font-bold text-gray-800">Season</th>
                  <th className="p-4 text-left font-bold text-gray-800">Crowd Level</th>
                  <th className="p-4 text-left font-bold text-gray-800">Price Level</th>
                  <th className="p-4 text-left font-bold text-gray-800">Recommended For</th>
                  <th className="p-4 text-left font-bold text-gray-800">What to Pack</th>
                </tr>
              </thead>
              <tbody>
                {seasonsData.map((season, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="p-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">{season.icon}</span>
                        <div>
                          <div className="font-medium">{season.name}</div>
                          <div className="text-sm text-gray-600">{season.period}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      {season.name === 'Spring' ? 'High' : 
                       season.name === 'Autumn' ? 'Medium-High' : 
                       season.name === 'Summer' ? 'Medium' : 'Low'}
                    </td>
                    <td className="p-4">
                      {season.name === 'Spring' ? '$$$' : 
                       season.name === 'Autumn' ? '$$' : 
                       season.name === 'Summer' ? '$$' : '$'}
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-700">
                        {season.name === 'Spring' ? 'Photographers, Nature lovers' : 
                         season.name === 'Summer' ? 'Festival goers, Families' : 
                         season.name === 'Autumn' ? 'Cultural enthusiasts, Hikers' : 
                         'Peace seekers, Onsen lovers'}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-gray-700">
                        {season.name === 'Spring' ? 'Light jacket, Camera' : 
                         season.name === 'Summer' ? 'Sun hat, Light clothes' : 
                         season.name === 'Autumn' ? 'Layers, Hiking shoes' : 
                         'Heavy coat, Boots'}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Seasonal Foods Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-3xl mr-3">🍜</span> Seasonal Foods of Shimane
        </h3>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-3">🌸</div>
            <h4 className="font-bold text-gray-800 mb-2">Spring</h4>
            <p className="text-gray-700 text-sm">Sakura mochi</p>
            <p className="text-gray-600 text-xs">Bamboo shoots</p>
            <p className="text-gray-600 text-xs">Fresh herbs</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-3">☀️</div>
            <h4 className="font-bold text-gray-800 mb-2">Summer</h4>
            <p className="text-gray-700 text-sm">Cold soba</p>
            <p className="text-gray-600 text-xs">Grilled eel</p>
            <p className="text-gray-600 text-xs">Summer vegetables</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-3">🍁</div>
            <h4 className="font-bold text-gray-800 mb-2">Autumn</h4>
            <p className="text-gray-700 text-sm">Matsutake mushrooms</p>
            <p className="text-gray-600 text-xs">Sweet potatoes</p>
            <p className="text-gray-600 text-xs">Persimmons</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl mb-3">❄️</div>
            <h4 className="font-bold text-gray-800 mb-2">Winter</h4>
            <p className="text-gray-700 text-sm">Hot pot (nabe)</p>
            <p className="text-gray-600 text-xs">Winter crab</p>
            <p className="text-gray-600 text-xs">Mochi</p>
          </div>
        </div>
      </div>

      {/* Japanese Vocabulary */}
      <div className="mt-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-3xl mr-3">🗣️</span> Japanese Season Vocabulary
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/70 p-4 rounded-lg">
            <div className="font-bold text-gray-800 text-lg mb-2">Hanami</div>
            <div className="text-gray-600 text-sm">花見 (はなみ)</div>
            <p className="text-gray-700 text-sm mt-1">Cherry blossom viewing</p>
          </div>
          
          <div className="bg-white/70 p-4 rounded-lg">
            <div className="font-bold text-gray-800 text-lg mb-2">Koyo</div>
            <div className="text-gray-600 text-sm">紅葉 (こうよう)</div>
            <p className="text-gray-700 text-sm mt-1">Autumn leaves viewing</p>
          </div>
          
          <div className="bg-white/70 p-4 rounded-lg">
            <div className="font-bold text-gray-800 text-lg mb-2">Yukimi</div>
            <div className="text-gray-600 text-sm">雪見 (ゆきみ)</div>
            <p className="text-gray-700 text-sm mt-1">Snow viewing</p>
          </div>
          
          <div className="bg-white/70 p-4 rounded-lg">
            <div className="font-bold text-gray-800 text-lg mb-2">Shiki</div>
            <div className="text-gray-600 text-sm">四季 (しき)</div>
            <p className="text-gray-700 text-sm mt-1">Four seasons</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Seasons;