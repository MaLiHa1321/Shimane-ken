// src/components/Attractions.jsx
import React from 'react';

const Attractions = () => {
  const famousPlaces = [
    {
      name: 'Izumo Taisha',
      japanese: '出雲大社 (いずもたいしゃ)',
      description: 'One of Japan\'s oldest and most important Shinto shrines',
      image: 'https://i.ibb.co.com/DDhLrVfB/izumo1.png',
      category: 'Shrine',
      importance: 'God of relationships'
    },
    {
      name: 'Matsue Castle',
      japanese: '松江城 (まつえじょう)',
      description: 'A National Treasure and one of Japan\'s original wooden castles with stunning views.',
      image: 'https://i.ibb.co.com/1t66r5Mb/images1.png',
      category: 'Castle',
      importance: 'National Treasure'
    },
    {
      name: 'Iwami Ginzan',
      japanese: '石見銀山 (いわみぎんざん)',
      description: 'UNESCO World Heritage silver mine',
      image: 'https://i.ibb.co.com/gFcBqxnC/Iwami-Ginzan.jpg',
      category: 'World Heritage',
      importance: '16th-20th century'
    },
    {
      name: 'Adachi Museum',
      japanese: '足立美術館 (あだちびじゅつかん)',
      description: 'World-class Japanese garden and art museum',
      image: 'https://i.ibb.co.com/gZ1gzVxP/Adachi-Museum1.png',
      category: 'Museum',
      importance: 'Top Japanese garden'
    }
  ];

  const naturalWonders = [
    {
      name: 'Lake Shinji',
      image: 'https://i.ibb.co.com/9mHGDbbj/Lake-Shinji-Footpath.webp',
      description: '7th largest lake in Japan, famous for sunsets'
    },
    {
      name: 'Oki Islands',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Daisen-Oki_National_Park03.jpg/800px-Daisen-Oki_National_Park03.jpg',
      description: 'Geopark islands in the Sea of Japan'
    },
    {
      name: 'Shimane Peninsula',
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Scenic coastal landscapes'
    }
  ];

  return (
    <section id="attractions" className="py-16 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">🏯</span>
          有名な場所 <span className="text-2xl text-gray-600">Famous Places</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover the cultural and natural treasures of Shimane
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {famousPlaces.map((place, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-500 animate-slideInUp"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                <span className="text-sm font-medium">{place.category}</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{place.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{place.japanese}</p>
              <p className="text-gray-700 mb-3">{place.description}</p>
              <div className="flex items-center text-sm text-gray-600">
                <span className="mr-2">⭐</span>
                <span>{place.importance}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* <div className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-3xl mr-3">⛩️</span> Famous Shrines & Spiritual Sites
        </h3>
        
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl shadow-xl p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl text-red-500 mb-4">🎎</div>
              <h4 className="font-bold text-gray-800 text-lg mb-2">Izumo Taisha</h4>
              <p className="text-gray-600 text-sm mb-3">出雲大社 (いずもたいしゃ)</p>
              <p className="text-gray-700">Most important shrine for marriage and relationships</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl text-pink-500 mb-4">💘</div>
              <h4 className="font-bold text-gray-800 text-lg mb-2">Yaegaki Shrine</h4>
              <p className="text-gray-600 text-sm mb-3">八重垣神社 (やえがきじんじゃ)</p>
              <p className="text-gray-700">Famous for matchmaking and love fortunes</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 transform hover:scale-105 transition-transform duration-300">
              <div className="text-4xl text-purple-500 mb-4">⚡</div>
              <h4 className="font-bold text-gray-800 text-lg mb-2">Kumano Taisha</h4>
              <p className="text-gray-600 text-sm mb-3">熊野大社 (くまのたいしゃ)</p>
              <p className="text-gray-700">One of Japan\'s oldest shrines</p>
            </div>
          </div>
          
          <div className="p-6 bg-white/50 rounded-xl">
            <p className="text-gray-700 text-lg">
              <span className="font-bold">Mythological Fact:</span> During October (Kannazuki), 
              all Japanese gods gather at Izumo Taisha, making it the only place with gods in Japan that month!
              <span className="block text-gray-600 text-sm mt-2">
                神無月 (かんなづき) には全国の神様が出雲大社に集まります
              </span>
            </p>
          </div>
        </div>
      </div> */}

      {/* <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-3xl mr-3">🌄</span> Natural Wonders
        </h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          {naturalWonders.map((wonder, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg">
              <img 
                src={wonder.image}
                alt={wonder.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
               
              </div>
              <div className="absolute bottom-4 left-4">
                <h4 className="text-white font-bold text-xl">{wonder.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
};

export default Attractions;