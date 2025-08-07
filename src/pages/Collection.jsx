import React from 'react';
import { Link } from 'react-router-dom';
import cardData from '../services/cardData'; 

const Collection = () => {
    const attractionCards = cardData.filter(card => card.category === 'attraction');
    const restaurantCards = cardData.filter(card => card.category === 'restaurant');

    return (
        <section className='py-12 bg-gray-100'> 
            <div className='container mx-auto px-4'>

                {/* ส่วนของสถานที่ท่องเที่ยว */}
                <h2 className='text-3xl font-bold text-center mb-8'>
                    Recommended tourist attractions
                </h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16'>
                    {attractionCards.map((card) => (
                        <Link to={`/collection/${card.id}`} key={card.id}>
                            <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                                <img
                                    src={card.imageUrl}
                                    alt={card.title}
                                    className='w-full h-48 object-cover'
                                />
                                <div className='p-4'>
                                    <h3 className='text-xl font-bold mb-1 text-center'>{card.title}</h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* ส่วนของร้านอาหาร */}
                <h2 className='text-3xl font-bold text-center mb-8'>
                    Recommended Seafood Restaurants
                </h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {restaurantCards.map((card) => (
                        <Link to={`/collection/${card.id}`} key={card.id}>
                            <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                                <img
                                    src={card.imageUrl}
                                    alt={card.title}
                                    className='w-full h-48 object-cover'
                                />
                                <div className='p-4'>
                                    <h3 className='text-xl font-bold mb-1 text-center' >{card.title}</h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Collection;