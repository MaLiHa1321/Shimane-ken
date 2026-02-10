// src/components/Culture.jsx
import React from 'react';

// load all files in src/assets and map by filename -> URL (Vite)
const _modules = import.meta.glob('../assets/*', { eager: true });
const assets = Object.fromEntries(
  Object.entries(_modules).map(([p, m]) => [p.split('/').pop(), (m && m.default) || m])
);

function getAsset(src) {
  if (!src) return '';
  if (/^https?:\/\//.test(src)) return src;
  return assets[src] || assets[decodeURIComponent(src)] || '';
}

const Culture = () => {
  const festivals = [
    {
      name: 'Izumo Taisha Kamimukae-sai',
      japanese: 'かみむかえさい',
      month: 'October',
      description: 'Ceremony welcoming all Japanese gods to Izumo',
      description_jp: 'かみをいずもにむかえるおまつりです。',
      image: 'Izumo Taisha Kamiari Festival1.png'
    },
    {
      name: 'Matsue Suitourou',
      japanese: 'まつえすいとうろ',
      month: 'August',
      description: 'A magical lantern festival lighting up the water channels of Matsue Castle town.',
      description_jp: 'まつえじょうの まちの すいろを てらす まほうてきな とうろうまつりです。',
      image: 'Matsue Suitoro.png'
    },
  {
  name: 'Iwami Kagura Festival',
  japanese: 'いわみかぐら',
  month: 'Year-round (mainly Autumn)',
  description: 'Dynamic traditional dance with powerful music and masks',
  description_jp: 'はくりょくのあるおんがくと、おめんをつかったでんとうのおどりです。',
  image: 'Iwami kagura1.png'
},

    {
  name: 'Sagi-mai (Heron Dance) Festival',
  japanese: 'さぎまい',
  month: 'July',
  description: 'Traditional elegant dance that looks like a white heron',
  description_jp: 'しろいさぎのように、ゆっくりとうつくしくおどるでんとうのおどりです。',
  image: 'Sagi-mai (Heron Dance) Festival1.png'
},

  ];

 

  return (
    <section id="culture" className="py-16 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">🎎</span>
          祭り  <span className="text-2xl text-gray-600">Festivals (まつり)
</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience the living traditions and vibrant festivals of Shimane
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {festivals.map((festival, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-500"
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <div className="relative h-44 overflow-hidden">
              <img
                src={getAsset(festival.image)}
                alt={festival.name}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <h3 className="text-white font-bold text-lg">{festival.name}</h3>
                <p className="text-gray-200 text-sm">{festival.japanese}</p>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-2">{festival.description}</p>
              {festival.description_jp && (
                <p className="text-gray-500 text-sm mb-4">{festival.description_jp}</p>
              )}
              <div className="flex justify-end">
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">{festival.month}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* <div className="mb-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-3xl mr-3">🎨</span> Traditional Arts & Crafts
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {traditionalArts.map((art, index) => (
            <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg">
              <img src={art.image} alt={art.title} className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
                <div className="p-4 text-white w-full">
                  <h4 className="font-bold text-lg mb-1">{art.title}</h4>
                  <p className="text-gray-200 text-sm">{art.description}</p>
                  {art.description_jp && <p className="text-gray-100 text-xs mt-1">{art.description_jp}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-red-100 to-yellow-100 rounded-2xl shadow-xl p-8">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 mb-6 md:mb-0">
            <img
              src={getAsset('Izumo Taisha Kamiari Festival1.png')}
              alt="Kagura performance"
              className="w-full rounded-xl shadow-lg"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="md:w-2/3 md:pl-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Cultural Significance</h3>
            <p className="text-gray-700 mb-4">
              Shimane is considered the birthplace of Japanese mythology, with many stories 
              from the Kojiki (Japan's oldest historical record) originating here. The region's 
              cultural practices have been passed down for over 1,300 years.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/70 p-4 rounded-lg">
                <div className="text-2xl mb-2">📜</div>
                <h4 className="font-bold text-gray-800">Historical Records</h4>
                <p className="text-gray-600 text-sm">Mentioned in Kojiki & Nihon Shoki</p>
              </div>
              <div className="bg-white/70 p-4 rounded-lg">
                <div className="text-2xl mb-2">🎭</div>
                <h4 className="font-bold text-gray-800">Performing Arts</h4>
                <p className="text-gray-600 text-sm">60+ Kagura dance groups</p>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
};

export default Culture;


// src/components/Culture.jsx
// import React from 'react';

// const Culture = () => {
//   const culturalExperiences = [
//     {
//       name: 'Izumo Taisha Kamimukae-sai',
//       japanese: '出雲大社 神迎祭',
//       hiragana: 'いずもたいしゃ かみむかえさい',
//       englishMeaning: 'Izumo Grand Shrine Gods Welcoming Festival',
//       description: 'Annual ceremony where all Japanese gods gather at Izumo Taisha in October',
//       bestTime: 'October 10th - 17th',
//       image: 'https://i.ibb.co.com/8Dv6P2Vq/Izumo-Taisha-Kamiari-Festival1.png',
//       category: 'Festival',
//       significance: 'Most important Shinto ritual in Japan'
//     },
//     {
//       name: 'Matsue Suitourou',
//       japanese: '松江水燈路',
//       hiragana: 'まつえすいとうろ',
//       englishMeaning: 'Matsue Water Lantern Path',
//       description: 'Summer festival with 10,000 lanterns illuminating Matsue Castle and waterways',
//       bestTime: 'Early August',
//       image: 'https://images.pexels.com/photos/1515168833906-d2a3b82b5d70.jpeg',
//       category: 'Lantern Festival',
//       significance: 'One of Japan\'s most beautiful night festivals'
//     },
//     {
//       name: 'Iwami Kagura',
//       japanese: '石見神楽',
//       hiragana: 'いわみかぐら',
//       englishMeaning: 'Iwami Sacred Music & Dance',
//       description: 'Traditional performing arts featuring dynamic mask dances and mythological stories',
//       bestTime: 'Year-round performances',
//       image: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg',
//       category: 'Performing Arts',
//       significance: 'UNESCO Intangible Cultural Heritage'
//     },
//     {
//       name: 'Izumo Soba Making',
//       japanese: '出雲そば作り',
//       hiragana: 'いずもそばつくり',
//       englishMeaning: 'Izumo Buckwheat Noodle Making',
//       description: 'Traditional preparation of dark buckwheat noodles served in three-tiered lacquer bowls',
//       bestTime: 'Any time (indoor activity)',
//       image: 'https://images.pexels.com/photos/884596/pexels-photo-884596.jpeg',
//       category: 'Culinary Tradition',
//       significance: 'Centuries-old culinary tradition'
//     }
//   ];

//   const culturalSites = [
//     {
//       name: 'Yaegaki Shrine',
//       japanese: '八重垣神社',
//       hiragana: 'やえがきじんじゃ',
//       description: 'Famous matchmaking shrine dedicated to the god of relationships',
//       bestFor: 'Praying for love and marriage',
//       image: 'https://images.pexels.com/photos/161401/fushimi-inari-taisha-shrine-kyoto-japan-temple-161401.jpeg'
//     },
//     {
//       name: 'Shimane Art Museum',
//       japanese: '島根県立美術館',
//       hiragana: 'しまねけんりつびじゅつかん',
//       description: 'Museum famous for its sunset views over Lake Shinji',
//       bestFor: 'Art appreciation and sunset viewing',
//       image: 'https://images.pexels.com/photos/1576937/pexels-photo-1576937.jpeg'
//     },
//     {
//       name: 'Traditional Workshops',
//       japanese: '伝統工芸体験',
//       hiragana: 'でんとうこうげいたいけん',
//       description: 'Hands-on experiences in lacquerware, pottery, and textile making',
//       bestFor: 'Cultural immersion and souvenirs',
//       image: 'https://images.pexels.com/photos/1509582/pexels-photo-1509582.jpeg'
//     }
//   ];

//   return (
//     <section id="culture" className="py-16 scroll-mt-20">
//       <div className="mb-12 text-center">
//         <h2 className="text-4xl font-bold text-gray-800 mb-3">
//           <span className="text-5xl mr-3">🎎</span>
//           文化と祭り <span className="text-2xl text-gray-600">Culture & Festivals</span>
//         </h2>
//         <p className="text-gray-600 max-w-2xl mx-auto">
//           Experience the living traditions and vibrant festivals of Shimane with Japanese language guide
//         </p>
//       </div>

//       {/* Cultural Experiences Grid */}
//       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//         {culturalExperiences.map((experience, index) => (
//           <div 
//             key={index}
//             className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-500 animate-slideInUp"
//             style={{ animationDelay: `${index * 150}ms` }}
//           >
//             <div className="relative h-48 overflow-hidden">
//               <img 
//                 src={experience.image}
//                 alt={experience.name}
//                 className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
//               />
//               <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
//                 <span className="text-sm font-medium">{experience.category}</span>
//               </div>
//               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
//                 <h3 className="text-white font-bold text-lg">{experience.name}</h3>
//                 <p className="text-gray-200 text-sm">{experience.japanese}</p>
//               </div>
//             </div>
            
//             <div className="p-6">
//               {/* Japanese Language Section */}
//               <div className="mb-4">
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-sm text-gray-500">Japanese:</span>
//                   <span className="text-sm font-medium text-gray-700">{experience.japanese}</span>
//                 </div>
//                 <div className="flex items-center justify-between mb-2">
//                   <span className="text-sm text-gray-500">Hiragana:</span>
//                   <span className="text-sm text-gray-700">{experience.hiragana}</span>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm text-gray-500">Meaning:</span>
//                   <span className="text-sm font-medium text-blue-600">{experience.englishMeaning}</span>
//                 </div>
//               </div>

//               {/* Description */}
//               <p className="text-gray-700 mb-4">{experience.description}</p>
              
//               {/* Details */}
//               <div className="space-y-3">
//                 <div className="flex items-start">
//                   <span className="text-yellow-500 mr-2">⏰</span>
//                   <div>
//                     <span className="font-medium text-gray-800 text-sm">Best Time to Visit:</span>
//                     <p className="text-gray-600 text-sm">{experience.bestTime}</p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-start">
//                   <span className="text-red-500 mr-2">⭐</span>
//                   <div>
//                     <span className="font-medium text-gray-800 text-sm">Significance:</span>
//                     <p className="text-gray-600 text-sm">{experience.significance}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Cultural Sites Section */}
//       <div className="mb-12">
//         <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//           <span className="text-3xl mr-3">🏛️</span> Cultural Sites & Experiences
//         </h3>
        
//         <div className="grid md:grid-cols-3 gap-6">
//           {culturalSites.map((site, index) => (
//             <div 
//               key={index}
//               className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300"
//             >
//               <div className="h-48 overflow-hidden">
//                 <img 
//                   src={site.image}
//                   alt={site.name}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
              
//               <div className="p-6">
//                 <div className="mb-4">
//                   <h4 className="font-bold text-gray-800 text-xl mb-2">{site.name}</h4>
//                   <div className="space-y-2">
//                     <div>
//                       <span className="text-sm text-gray-600">Japanese: </span>
//                       <span className="font-medium">{site.japanese}</span>
//                     </div>
//                     <div>
//                       <span className="text-sm text-gray-600">Hiragana: </span>
//                       <span className="text-gray-700">{site.hiragana}</span>
//                     </div>
//                   </div>
//                 </div>
                
//                 <p className="text-gray-700 mb-4">{site.description}</p>
                
//                 <div className="bg-white/70 rounded-lg p-3">
//                   <div className="flex items-center">
//                     <span className="text-green-500 mr-2">✓</span>
//                     <div>
//                       <span className="font-medium text-gray-800 text-sm">Best For:</span>
//                       <p className="text-gray-600 text-sm">{site.bestFor}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Cultural Guide Section */}
//       <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl shadow-xl p-8">
//         <div className="flex flex-col lg:flex-row items-center">
//           <div className="lg:w-1/3 mb-6 lg:mb-0">
//             <div className="text-center">
//               <div className="text-8xl mb-4">🗾</div>
//               <h3 className="text-2xl font-bold text-gray-800">Cultural Guide</h3>
//               <p className="text-gray-600">Japanese Language Tips</p>
//             </div>
//           </div>
          
//           <div className="lg:w-2/3 lg:pl-8">
//             <div className="grid md:grid-cols-2 gap-6">
//               <div className="bg-white/70 p-6 rounded-xl">
//                 <h4 className="font-bold text-gray-800 mb-3 flex items-center">
//                   <span className="mr-2">🎎</span> Festival Etiquette
//                 </h4>
//                 <ul className="space-y-2">
//                   <li className="flex items-start">
//                     <span className="text-green-500 mr-2">•</span>
//                     <span className="text-gray-700">Bow slightly when entering shrine grounds</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-green-500 mr-2">•</span>
//                     <span className="text-gray-700">Say "おはようございます" (ohayou gozaimasu) in morning</span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-green-500 mr-2">•</span>
//                     <span className="text-gray-700">Remove shoes when entering traditional buildings</span>
//                   </li>
//                 </ul>
//               </div>
              
//               <div className="bg-white/70 p-6 rounded-xl">
//                 <h4 className="font-bold text-gray-800 mb-3 flex items-center">
//                   <span className="mr-2">🗣️</span> Useful Phrases
//                 </h4>
//                 <div className="space-y-3">
//                   <div>
//                     <div className="font-medium text-gray-800">すみません (sumimasen)</div>
//                     <div className="text-gray-600 text-sm">Excuse me / Sorry</div>
//                   </div>
//                   <div>
//                     <div className="font-medium text-gray-800">きれいですね (kirei desu ne)</div>
//                     <div className="text-gray-600 text-sm">It's beautiful, isn't it?</div>
//                   </div>
//                   <div>
//                     <div className="font-medium text-gray-800">おいしいです (oishii desu)</div>
//                     <div className="text-gray-600 text-sm">It's delicious</div>
//                   </div>
//                 </div>
//               </div>
//             </div>
            
//             <div className="mt-6 p-4 bg-white/50 rounded-lg">
//               <p className="text-gray-700">
//                 <span className="font-bold">Cultural Tip:</span> When visiting shrines, 
//                 follow the purification ritual: wash hands and mouth at the temizuya (water basin) 
//                 before approaching the main hall.
//                 <span className="block text-gray-600 text-sm mt-2">
//                   神社では、手水舎で手と口を清めてから本殿に進みます
//                 </span>
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Seasonal Guide */}
//       <div className="mt-12">
//         <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
//           <span className="text-3xl mr-3">🌸</span> Seasonal Cultural Calendar
//         </h3>
        
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <div className="bg-gradient-to-br from-pink-50 to-red-50 p-4 rounded-xl">
//             <div className="text-2xl mb-2">🌸</div>
//             <h4 className="font-bold text-gray-800">Spring (Mar-May)</h4>
//             <p className="text-gray-600 text-sm">Cherry blossom viewing parties</p>
//           </div>
          
//           <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl">
//             <div className="text-2xl mb-2">☀️</div>
//             <h4 className="font-bold text-gray-800">Summer (Jun-Aug)</h4>
//             <p className="text-gray-600 text-sm">Festivals and fireworks</p>
//           </div>
          
//           <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-xl">
//             <div className="text-2xl mb-2">🍁</div>
//             <h4 className="font-bold text-gray-800">Autumn (Sep-Nov)</h4>
//             <p className="text-gray-600 text-sm">Moon viewing and harvest festivals</p>
//           </div>
          
//           <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl">
//             <div className="text-2xl mb-2">❄️</div>
//             <h4 className="font-bold text-gray-800">Winter (Dec-Feb)</h4>
//             <p className="text-gray-600 text-sm">New Year celebrations and snow festivals</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Culture;