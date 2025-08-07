import React from 'react';
import { Link } from 'react-router-dom';
import cardData from '../services/cardData'; 

const Location = () => {
  const attractionCards = cardData.filter(card => card.category === 'attraction');
  const restaurantCards = cardData.filter(card => card.category === 'restaurant');

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">

        {/* Tourist Attractions */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Recommended Tourist Attractions
        </h2>
        <hr className="border-t-4 border-cyan-500 w-95mx-auto mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {attractionCards.map((card) => (
            <Link to={`/location/${card.id}`} key={card.id}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="w-full h-48 md:h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-center text-gray-800">{card.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Recommended Seafood Restaurants
        </h2>
        <hr className="border-t-4 border-cyan-500 w-95mx-auto mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurantCards.map((card) => (
            <Link to={`/location/${card.id}`} key={card.id}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="w-full h-48 md:h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-center text-gray-800">{card.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Location;
