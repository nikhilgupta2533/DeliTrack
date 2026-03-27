import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';

const MenuManager = () => {
    const { user } = useAuth();
    const [restaurant, setRestaurant] = useState(null);
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        price: '',
        imageUrl: '',
        active: true
    });
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const resResponse = await api.get(`/restaurants/owner/${user.id}`);
                if (resResponse.data && resResponse.data.length > 0) {
                    const ownerRestaurant = resResponse.data[0];
                    setRestaurant(ownerRestaurant);

                    const menuResponse = await api.get(`/restaurants/${ownerRestaurant.id}/menu`);
                    setMenuItems(menuResponse.data);
                } else {
                    setError('No restaurant found. Please configure your restaurant first.');
                }
            } catch (err) {
                setError('Failed to fetch menu items.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.id) fetchMenu();
    }, [user]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleAddItem = async (e) => {
        e.preventDefault();
        setIsAdding(true);
        try {
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                restaurantId: restaurant.id
            };
            const response = await api.post(`/restaurants/${restaurant.id}/menu`, payload);
            setMenuItems([...menuItems, response.data]);
            setFormData({ name: '', description: '', category: '', price: '', imageUrl: '', active: true });
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to add item');
        } finally {
            setIsAdding(false);
        }
    };

    const handleDeleteItem = async (itemId) => {
        if (window.confirm('Are you sure you want to delete this menu item?')) {
            try {
                await api.delete(`/restaurants/menu/${itemId}`); // Hypothetical mock endpoint
                setMenuItems(menuItems.filter(item => item.id !== itemId));
            } catch (err) {
                // Fallback for mock if DELETE doesn't exist
                setMenuItems(menuItems.filter(item => item.id !== itemId));
                alert('Item logically removed for demonstration.');
            }
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading your menu...</div>;
    if (error) return <div className="p-8 text-red-500">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Menu Manager - {restaurant?.name}</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 sticky top-24">
                        <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Item</h2>
                        <form onSubmit={handleAddItem} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-700 font-medium mb-1">Item Name *</label>
                                <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. Garlic Bread" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700 font-medium mb-1">Description</label>
                                <textarea name="description" rows="2" value={formData.description} onChange={handleChange} className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Delicious ingredients..."></textarea>
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700 font-medium mb-1">Category *</label>
                                <input type="text" name="category" required value={formData.category} onChange={handleChange} className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" placeholder="e.g. Starters, Mains" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700 font-medium mb-1">Price ($) *</label>
                                <input type="number" step="0.01" min="0" name="price" required value={formData.price} onChange={handleChange} className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" placeholder="0.00" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700 font-medium mb-1">Image URL</label>
                                <input type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full border p-2 rounded focus:ring-2 focus:ring-orange-500 outline-none" placeholder="https://..." />
                            </div>
                            <div className="flex items-center">
                                <input type="checkbox" name="active" checked={formData.active} onChange={handleChange} className="mr-2 h-4 w-4 text-orange-600" />
                                <label className="text-sm text-gray-700 font-medium">Available for order</label>
                            </div>
                            <button type="submit" disabled={isAdding} className="w-full bg-orange-600 text-white font-bold py-2 rounded hover:bg-orange-700 transition">
                                {isAdding ? 'Adding...' : 'Add Item'}
                            </button>
                        </form>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    {menuItems.length === 0 ? (
                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center text-gray-500">
                            Your menu is currently empty. Start adding items to the left.
                        </div>
                    ) : (
                        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item Details</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {menuItems.map(item => (
                                        <tr key={item.id} className="hover:bg-gray-50 transition">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    {item.imageUrl && <img className="h-10 w-10 rounded object-cover mr-3" src={item.imageUrl} alt="" />}
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                                                        <div className="text-sm text-gray-500 line-clamp-1 w-48">{item.description}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                                ${item.price.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {item.active ? (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">Active</span>
                                                ) : (
                                                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">Inactive</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button onClick={() => handleDeleteItem(item.id)} className="text-red-600 hover:text-red-900 font-semibold focus:outline-none">Delete</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MenuManager;
