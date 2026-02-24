import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
    return (
        <Link to={`/restaurant/${restaurant.id}`} className="block h-full">
            <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden border border-gray-100 h-full flex flex-col">
                <div className="h-48 bg-gray-200 w-full object-cover">
                    {restaurant.imageUrl ? (
                        <img src={restaurant.imageUrl} alt={restaurant.name} className="h-full w-full object-cover" />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">
                            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                        </div>
                    )}
                </div>
                <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-gray-800 line-clamp-1">{restaurant.name}</h3>
                        {restaurant.rating && (
                            <span className="flex items-center text-sm font-semibold bg-green-100 text-green-800 px-2 py-0.5 rounded">
                                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                {restaurant.rating}
                            </span>
                        )}
                    </div>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2">{restaurant.description}</p>
                    <div className="mt-auto pt-3 flex text-sm text-gray-500 border-t border-gray-50">
                        {restaurant.category && <span className="font-medium mr-3">{restaurant.category}</span>}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RestaurantCard;
