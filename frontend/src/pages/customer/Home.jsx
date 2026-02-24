import React, { useState, useEffect } from 'react';
import api from '../../api/axiosConfig';
import RestaurantCard from '../../components/customer/RestaurantCard';

const Home = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRestaurants = async () => {
            try {
                const response = await api.get('/restaurants/active');
                // Page object response structure parsing
                setRestaurants(response.data.content || response.data);
            } catch (err) {
                setError('Failed to load restaurants. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchRestaurants();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Craving something?</h1>
                <p className="text-gray-600">Discover top restaurants delivering near you.</p>
            </div>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
                    <p className="text-red-700">{error}</p>
                </div>
            )}

            {!error && (!restaurants || restaurants.length === 0) && (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-100">
                    <h3 className="text-xl font-medium text-gray-800">No restaurants available right now.</h3>
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {restaurants?.map(restaurant => (
                    <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
            </div>
        </div>
    );
};

export default Home;
