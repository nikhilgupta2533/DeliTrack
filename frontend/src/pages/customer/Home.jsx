import React, { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import RestaurantCard from '../../components/customer/RestaurantCard';
import SkeletonCard from '../../components/common/SkeletonCard';

const Home = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                // Add a small delay for better UX demo of skeleton
                // await new Promise(resolve => setTimeout(resolve, 800));
                const response = await api.get('/restaurants');
                setRestaurants(response.data.content || response.data);
            } catch (err) {
                setError('Failed to load restaurants. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchRestaurants();
    }, []);

    const filteredRestaurants = restaurants?.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 py-20 px-4">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 animate-fade-in">
                        Delivering Flavor <br className="md:hidden" /> to Your Doorstep
                    </h1>
                    <p className="text-orange-100 text-xl mb-10 max-w-2xl mx-auto">
                        Order from the best local restaurants with Delitrack. Fast, fresh, and reliable.
                    </p>

                    <div className="max-w-2xl mx-auto relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                            <svg className="h-6 w-6 text-gray-400 group-focus-within:text-orange-600 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-14 pr-10 py-5 bg-white border-2 border-transparent focus:border-orange-300 rounded-full text-lg shadow-2xl focus:outline-none transition-all placeholder-gray-400"
                            placeholder="What would you like to eat today?"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="absolute right-3 top-3 bottom-3 px-8 bg-orange-600 text-white rounded-full font-bold hover:bg-orange-700 transition hidden md:block">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Popular Restaurants</h2>
                        <p className="text-gray-500">Curated favorites from your neighborhood</p>
                    </div>
                    {filteredRestaurants?.length > 0 && (
                        <span className="text-orange-600 font-medium">
                            {filteredRestaurants.length} restaurants found
                        </span>
                    )}
                </div>

                {error && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r">
                        <p className="text-red-700 font-medium">{error}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {loading ? (
                        [...Array(8)].map((_, i) => <SkeletonCard key={i} />)
                    ) : filteredRestaurants?.length > 0 ? (
                        filteredRestaurants.map(restaurant => (
                            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                        ))
                    ) : !error && (
                        <div className="col-span-full text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <div className="text-5xl mb-4">🍽️</div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">No restaurants matched your search</h3>
                            <p className="text-gray-500">Try searching for a different cuisine or name.</p>
                            <button
                                onClick={() => setSearchTerm('')}
                                className="mt-4 text-orange-600 font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;
