// src/components/Cuisine.jsx
import React from 'react';

const Cuisine = () => {
  const famousFoods = [
    {
      name: 'Izumo Soba',
      japanese: '出雲そば (いずもそば)',
      description: 'Dark buckwheat noodles served in three stacked lacquer bowls ',
      description_jp: 'くろい そば の めん を、みつ の うるし の うつわ で たべる、むかしからある たべものです。',
      image: 'https://i.ibb.co.com/XkvVkvBm/soba-1.png',
      ingredients: 'Buckwheat flour, dipping sauce, green onions',
    },
    {
      name: 'Shijimi Clam Soup',
      japanese: '蜆汁',
      description: 'Clear soup made with freshwater clams from Lake Shinji',
      description_jp: 'しんじこの ちいさい かいを つかった、あまーい あたたかい しるです。',
      image: 'https://i.ibb.co.com/7NjV59nV/Shijimi-Soup1.png',
      ingredients: 'Shijimi clams, miso, tofu, green onions',
    },
    {
      name: 'Taimeishi',
      japanese: '鯛めし',
      description: 'Sea bream rice cooked with whole fish and seasonal vegetables',
      description_jp: 'たいという さかなを まるごと いれて、ごはんを たいた、とくべつな たべもの です。',
      image: 'https://i.ibb.co.com/5WYrh06F/Taimeishi1.png',
      ingredients: 'Sea bream, rice, vegetables, dashi',
    },
    {
      name: 'Matsue Wagashi',
      japanese: '松江和菓子',
      description: 'Traditional Japanese sweets reflecting seasonal beauty',
      description_jp: 'きせつの うつくしさを あらわした、むかしからある にほんの おかし です。',
      image: 'https://i.ibb.co.com/WNB4DXqn/Matsue-Wagashi1.png',
      ingredients: 'Rice flour, red bean paste, sugar',
    }
  ];

 

  return (
    <section id="food" className="py-16 scroll-mt-20">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          <span className="text-5xl mr-3">🍜</span>
          有名な食べ物 <span className="text-2xl text-gray-600">Famous Food</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Savor the unique flavors and culinary traditions of Shimane
        </p>
        <p className="text-gray-500 max-w-2xl mx-auto mt-2">
          しまねの おいしい たべもの を、ぜひ たべて みてください。
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {famousFoods.map((food, index) => (
          <div 
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-500 animate-slideInUp"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={food.image}
                alt={food.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <h3 className="text-white font-bold text-lg">{food.name}</h3>
                <p className="text-gray-200 text-sm">{food.japanese}</p>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-2">{food.description}</p>
              {food.description_jp && (
                <p className="text-gray-500 text-sm mb-4">{food.description_jp}</p>
              )}
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="font-medium text-gray-800 flex items-center">
                    <span className="mr-2">🥢</span> Main Ingredients:
                  </span>
                  <span className="text-gray-600 ml-4">{food.ingredients}</span>
                </div>
                {/* <div className="text-sm">
                  <span className="font-medium text-gray-800 flex items-center">
                    <span className="mr-2">⭐</span> Special Feature:
                  </span>
                  <span className="text-gray-600 ml-4">{food.special}</span>
                </div> */}
              </div>
            </div>
          </div>
        ))}
      </div>

     
    </section>
  );
};

export default Cuisine;