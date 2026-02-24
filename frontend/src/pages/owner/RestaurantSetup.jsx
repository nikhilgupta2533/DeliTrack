import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';

const RestaurantSetup = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        imageUrl: '',
        isActive: true
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const payload = {
                ...formData,
                ownerId: user.id
            };

            await api.post('/restaurants', payload);
            navigate('/dashboard'); // Go back to owner dashboard
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create restaurant. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-16">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Set Up Your Restaurant</h2>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 border-l-4 border-red-500 mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Restaurant Name *</label>
                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="e.g. Delitrack Pizza"
                            className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Description *</label>
                        <textarea
                            name="description"
                            required
                            rows="4"
                            placeholder="Tell customers about your food..."
                            className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            value={formData.description}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-gray-700 font-medium mb-1">Category</label>
                            <input
                                type="text"
                                name="category"
                                placeholder="e.g. Italian, Thai, Bakery"
                                className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                value={formData.category}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="flex-1">
                            <label className="block text-gray-700 font-medium mb-1">Image URL</label>
                            <input
                                type="url"
                                name="imageUrl"
                                placeholder="https://example.com/image.jpg"
                                className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                value={formData.imageUrl}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="px-6 py-2.5 bg-gray-100 text-gray-700 font-medium rounded hover:bg-gray-200 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-orange-600 text-white font-bold py-2.5 rounded hover:bg-orange-700 transition"
                        >
                            {loading ? 'Setting up...' : 'Create Restaurant'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default RestaurantSetup;
