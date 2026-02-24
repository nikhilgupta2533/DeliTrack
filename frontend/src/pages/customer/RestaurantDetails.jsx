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
                const resResponse = await api.get(`/restaurants/${id}`);
                setRestaurant(resResponse.data);

                const menuResponse = await api.get(`/restaurants/${id}/menu`);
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
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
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
            <div className="h-64 bg-gray-800 relative">
                {restaurant.imageUrl && (
                    <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover opacity-60" />
                )}
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 w-full">
                        <h1 className="text-4xl font-bold text-white mb-2">{restaurant.name}</h1>
                        <p className="text-gray-200 text-lg max-w-2xl">{restaurant.description}</p>
                        <div className="flex gap-4 mt-4 text-sm text-white">
                            {restaurant.rating && <span className="bg-green-600 px-2 py-1 rounded font-semibold">★ {restaurant.rating}</span>}
                            {restaurant.category && <span className="bg-gray-700 px-2 py-1 rounded capitalize">{restaurant.category}</span>}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <button onClick={() => navigate('/')} className="text-orange-600 hover:underline mb-6 inline-block font-medium">
                    &larr; Back to Restaurants
                </button>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">Menu</h2>

                {menuItems.length === 0 ? (
                    <div className="text-gray-500 p-8 text-center bg-white rounded-lg shadow-sm border border-gray-100">
                        <p className="text-lg">No menu items available right now.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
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
