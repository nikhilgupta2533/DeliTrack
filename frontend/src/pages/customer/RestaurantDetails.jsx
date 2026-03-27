import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axiosConfig';
import MenuItemCard from '../../components/customer/MenuItemCard';
import { useCartStore } from '../../store/useCartStore';

const RestaurantDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [restaurant, setRestaurant] = useState(null);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const addItem = useCartStore((state) => state.addItem);

    useEffect(() => {
        const fetchRestaurantAndMenu = async () => {
            try {
                // await new Promise(resolve => setTimeout(resolve, 600));
                const [resResponse, menuResponse] = await Promise.all([
                    api.get(`/restaurants/${id}`),
                    api.get(`/restaurants/${id}/menu`)
                ]);
                setRestaurant(resResponse.data);
                setMenuItems(menuResponse.data);
            } catch (err) {
                setError('Failed to load restaurant details.');
            } finally {
                setLoading(false);
            }
        };

        fetchRestaurantAndMenu();
    }, [id]);

    const handleAddToCart = (item) => {
        addItem(item, parseInt(id));
    };

    if (loading) {
        return (
            <div className="animate-pulse">
                <div className="h-64 bg-gray-200" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="h-8 bg-gray-200 rounded w-1/4 mb-8" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-32 bg-gray-100 rounded-lg" />
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 rounded">
                    <p className="text-red-700">{error}</p>
                </div>
                <button onClick={() => navigate(-1)} className="text-orange-600 hover:underline">
                    &larr; Go Back
                </button>
            </div>
        );
    }

    if (!restaurant) return null;

    return (
        <div className="pb-12">
            {/* Hero Section */}
            <div className="h-64 lg:h-80 bg-gray-800 relative">
                {restaurant.imageUrl ? (
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover opacity-60" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-r from-gray-700 to-gray-900" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
                        <div className="flex gap-2 mb-3">
                            <span className="bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                                {restaurant.category || 'Restaurant'}
                            </span>
                            {restaurant.rating && (
                                <span className="bg-white text-gray-900 text-xs font-bold px-2 py-1 rounded flex items-center">
                                    ★ {restaurant.rating}
                                </span>
                            )}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 shadow-sm">{restaurant.name}</h1>
                        <p className="text-gray-200 text-lg max-w-2xl leading-relaxed">{restaurant.description}</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex items-center justify-between mb-10 border-b border-gray-100 pb-4">
                    <button onClick={() => navigate('/')} className="text-gray-500 hover:text-orange-600 transition flex items-center font-medium">
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Back to Restaurants
                    </button>
                    <div className="text-gray-400 text-sm italic">
                        Estimated delivery time: 30-45 mins
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-gray-900 mb-8">Full Menu</h2>

                {menuItems.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                        <div className="text-5xl mb-4">📭</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">No menu available yet</h3>
                        <p className="text-gray-500">Check back later or browse other restaurants.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {menuItems.map((item) => (
                            <MenuItemCard key={item.id} item={item} onAddToCart={handleAddToCart} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RestaurantDetails;
