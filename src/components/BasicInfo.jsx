// src/components/BasicInfo.jsx
import React from 'react';

const BasicInfo = () => {
  const infoCards = [
    {
      icon: '👑',
      title: 'Capital',
      value: 'Matsue',
      japanese: '松江 (まつえ)',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Matsue_Castle_03.jpg/800px-Matsue_Castle_03.jpg',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '👥',
      title: 'Population',
      value: '664,539',
      japanese: '人口 (じんこう)',
      description: '46th in Japan (2023)',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🗾',
      title: 'Area',
      value: '6,708 km²',
      japanese: '面積 (めんせき)',
      description: '19th largest prefecture',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: '💰',
      title: 'GDP',
      value: '¥2.4 trillion',
      japanese: '経済 (けいざい)',
      description: 'Agriculture & Tourism',
      image: 'https://images.unsplash.com/photo-1515168833906-d2a3b82b5d70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      color: 'from-orange-500 to-red-500'
    }
  ];

  const latestStats = [
    { 
      title: 'Population Density', 
      value: '99/km²', 
      trend: 'Lowest in Japan' 
    },
    { 
      title: 'Average Age', 
      value: '48.2 years', 
      trend: 'Aging population' 
    },
    { 
      title: 'Tourism (2023)', 
      value: '8.2M visitors', 
      trend: '↑ 15% from 2022' 
    },
    { 
      title: 'UNESCO Sites', 
      value: '2 sites', 
      trend: 'World Heritage' 
    }
  ];

  return (
    <section id="information" className="py-16 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">📊</span>
          基本情報 <span className="text-2xl text-gray-600">Basic Information</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Latest statistics and facts about Shimane Prefecture (2023-2024)
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {infoCards.map((card, index) => (
          <div 
            key={index}
            className="group relative overflow-hidden rounded-2xl shadow-xl transform hover:-translate-y-2 transition-all duration-500 animate-slideInUp"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-80`}></div>
            </div>
            
            <div className="relative p-6 text-white min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="text-4xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-3xl font-bold mb-2">{card.value}</p>
                <p className="text-white/90">{card.japanese}</p>
              </div>
              {card.description && (
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-sm text-white/80">{card.description}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* <div className="bg-white rounded-2xl shadow-xl p-8 animate-fadeIn">
        <h3 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <span className="mr-3">📈</span> Latest Statistics & Trends
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {latestStats.map((stat, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 transform hover:-translate-y-1"
            >
              <h4 className="font-semibold text-gray-700 mb-3">{stat.title}</h4>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  stat.trend.includes('↑') 
                    ? 'bg-green-100 text-green-700' 
                    : stat.trend.includes('Lowest')
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-purple-100 text-purple-700'
                }`}>
                  {stat.trend}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
            <div className="flex items-start">
              <span className="text-3xl mr-4">🏙️</span>
              <div>
                <h4 className="font-bold text-gray-800 text-lg mb-3">Major Cities</h4>
                <ul className="space-y-2">
                  <li className="flex justify-between">
                    <span className="font-medium">Matsue (Capital)</span>
                    <span className="text-gray-600">200,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-medium">Izumo</span>
                    <span className="text-gray-600">175,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-medium">Masuda</span>
                    <span className="text-gray-600">45,000</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
            <div className="flex items-start">
              <span className="text-3xl mr-4">🌱</span>
              <div>
                <h4 className="font-bold text-gray-800 text-lg mb-3">Key Industries</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white rounded-full text-sm">Agriculture</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm">Tourism</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm">Fisheries</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm">Electronics</span>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  Known for rice, persimmons, and beef production
                </p>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
};

export default BasicInfo;