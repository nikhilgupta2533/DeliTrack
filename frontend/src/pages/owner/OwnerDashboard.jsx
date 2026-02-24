import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';

const OwnerDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const checkOwnerRestaurants = async () => {
            try {
                const response = await api.get(`/restaurants/owner/${user.id}`);
                setRestaurants(response.data);
            } catch (err) {
                setError('Failed to fetch your restaurants.');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            checkOwnerRestaurants();
        }
    }, [user]);

    if (loading) {
        return <div className="flex justify-center p-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div></div>;
    }

    if (error) {
        return <div className="text-red-500 text-center p-8">{error}</div>;
    }

    if (restaurants.length === 0) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Delitrack, {user.username}!</h2>
                    <p className="text-gray-600 mb-8 text-lg">It looks like you haven't set up your restaurant yet. Let's get started.</p>
                    <button
                        onClick={() => navigate('/owner/setup')}
                        className="bg-orange-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-700 transition shadow-sm text-lg"
                    >
                        Create My Restaurant
                    </button>
                </div>
            </div>
        );
    }

    const restaurant = restaurants[0]; // Assuming one restaurant per owner for now

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{restaurant.name}</h2>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                <div className="flex gap-4">
                    {restaurant.category && <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">{restaurant.category}</span>}
                    {restaurant.isActive ?
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>Active</span> :
                        <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium flex items-center"><span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>Inactive</span>
                    }
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link to="/owner/menu" className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition group">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition">Manage Menu</h3>
                        <svg className="w-6 h-6 text-gray-400 group-hover:text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </div>
                    <p className="text-gray-500">Add, edit, or remove items from your public menu.</p>
                </Link>

                <Link to="/owner/orders" className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition group">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition">Track Orders</h3>
                        <svg className="w-6 h-6 text-gray-400 group-hover:text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </div>
                    <p className="text-gray-500">View live incoming orders and update their status.</p>
                </Link>
            </div>
        </div>
    );
};

export default OwnerDashboard;
