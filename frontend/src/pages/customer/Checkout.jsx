import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/useCartStore';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';

const Checkout = () => {
    const { items, getTotalPrice, restaurantId, clearCart } = useCartStore();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (items.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] p-8">
                <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
                <button onClick={() => navigate('/')} className="text-orange-600 hover:underline">
                    Browse Restaurants
                </button>
            </div>
        );
    }

    const handleCheckout = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        setIsSubmitting(true);
        setError('');

        // Mapping Zustand state objects to Backend required structures.
        const orderItems = items.map(item => ({
            menuItemId: item.id,
            quantity: item.quantity,
            priceAtTime: item.price
        }));

        const payload = {
            restaurantId,
            customerId: user.id,
            deliveryAddressId: 1, // Mocking an existing DB address ID for now
            orderItems: orderItems
        };

        try {
            // Endpoint depends on what was generated in Phase 2
            // We will assume POST `/api/orders`
            const response = await api.post('/orders', payload);
            const newOrder = response.data;

            clearCart();
            navigate(`/order-confirmation/${newOrder.id}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Checkout</h1>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 border-l-4 border-red-500 mb-6">
                    {error}
                </div>
            )}

            <div className="bg-white rounded-lg shadow border border-gray-100 p-6 flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2 order-2 md:order-1">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Delivery Details</h2>
                    <form onSubmit={handleCheckout} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Full Name</label>
                            <input type="text" readOnly value={user?.username || ''} className="w-full bg-gray-50 border px-4 py-2 rounded text-gray-500" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Delivery Address</label>
                            <textarea
                                required
                                rows="3"
                                placeholder="123 Main St, Apt 4B..."
                                className="w-full border px-4 py-2 rounded focus:ring-2 focus:ring-orange-500"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                            />
                        </div>

                        <div className="pt-4 border-t">
                            <h3 className="text-lg font-bold text-gray-800 mb-2">Simulated Payment</h3>
                            <div className="p-4 bg-gray-50 rounded border flex items-center gap-3">
                                <input type="radio" checked readOnly className="w-4 h-4 text-orange-600" />
                                <span className="font-medium text-gray-700">Cash / Card on Delivery</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-orange-600 text-white font-bold text-lg py-3 rounded-lg hover:bg-orange-700 transition"
                        >
                            {isSubmitting ? 'Placing Order...' : `Pay $${getTotalPrice().toFixed(2)}`}
                        </button>
                    </form>
                </div>

                <div className="md:w-1/2 order-1 md:order-2 bg-gray-50 p-4 rounded-lg">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b">Order Summary</h2>
                    <div className="space-y-3 mb-4 max-h-64 overflow-y-auto pr-2">
                        {items.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-white p-2 rounded shadow-sm text-sm">
                                <div>
                                    <span className="font-medium">{item.name}</span>
                                    <div className="text-gray-500 text-xs">Qty: {item.quantity} x ${item.price.toFixed(2)}</div>
                                </div>
                                <div className="font-semibold text-gray-800">${(item.quantity * item.price).toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                    <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-900">
                        <span>Total</span>
                        <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
