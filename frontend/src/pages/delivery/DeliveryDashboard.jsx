import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';
import AvailableOrderList from '../../components/delivery/AvailableOrderList';

const DeliveryDashboard = () => {
    const { user } = useAuth();
    const [availableOrders, setAvailableOrders] = useState([]);
    const [activeDelivery, setActiveDelivery] = useState(null); // Just handle 1 at a time for MVP
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDeliveryState = async () => {
            try {
                // First check if user has an active delivery (mocking by checking all delivery user's assigned)
                const myOrders = await api.get(`/orders/delivery/${user.id}`);
                const active = myOrders.data.content?.find(o => ['OUT_FOR_DELIVERY'].includes(o.status));

                if (active) {
                    setActiveDelivery(active);
                } else {
                    // Otherwise fetch pooled available
                    const pooled = await api.get('/orders/available');
                    setAvailableOrders(pooled.data.content || pooled.data);
                }
            } catch (err) {
                setError('Failed to load delivery board.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.id) fetchDeliveryState();
    }, [user]);

    const handleAcceptDelivery = async (orderId) => {
        try {
            // Mocking assigning the delivery user to the order while transistioning status. 
            // If endpoint doesn't physically map deliveryId, it maps status.
            const res = await api.put(`/orders/${orderId}/status?status=OUT_FOR_DELIVERY`);
            setActiveDelivery(res.data);
            setAvailableOrders(availableOrders.filter(o => o.id !== orderId));
        } catch (err) {
            alert('Someone might have already taken this order! Refreshing...');
            const pooled = await api.get('/orders/available');
            setAvailableOrders(pooled.data.content || pooled.data);
        }
    };

    const handleDropoff = async () => {
        try {
            await api.put(`/orders/${activeDelivery.id}/status?status=DELIVERED`);
            setActiveDelivery(null);
            // Fetch pool again
            const pooled = await api.get('/orders/available');
            setAvailableOrders(pooled.data.content || pooled.data);
        } catch (err) {
            alert('Failed to mark delivered');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Checking dispatch...</div>;
    if (error) return <div className="p-8 text-red-500 text-center">{error}</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Dispatch Board</h1>

            {activeDelivery ? (
                <div className="bg-white rounded-lg shadow-sm border border-orange-200 p-8 text-center">
                    <div className="inline-block bg-orange-100 text-orange-800 p-3 rounded-full mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Active Delivery In Progress</h2>
                    <p className="text-gray-600 mb-6 text-lg">You are delivering Order #{activeDelivery.id}</p>

                    <div className="bg-gray-50 p-4 rounded text-left mb-8 max-w-sm mx-auto border border-gray-100">
                        <div className="flex justify-between border-b pb-2 mb-2">
                            <span className="font-semibold text-gray-700">From</span>
                            <span className="text-gray-900 font-bold">Res #{activeDelivery.restaurantId}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2 mb-2">
                            <span className="font-semibold text-gray-700">To</span>
                            <span className="text-gray-900 font-bold">Addr #{activeDelivery.deliveryAddressId}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="font-semibold text-green-700">Payout</span>
                            <span className="text-green-700 font-bold">$5.00</span>
                        </div>
                    </div>

                    <button
                        onClick={handleDropoff}
                        className="w-full sm:w-auto bg-orange-600 text-white font-bold py-3 px-12 rounded-lg hover:bg-orange-700 transition"
                    >
                        Mark Delivered
                    </button>
                </div>
            ) : (
                <div className="opacity-100">
                    <h2 className="text-xl font-bold mb-4 text-gray-700 pb-2 border-b-2 border-green-200">Available Orders For You</h2>
                    {availableOrders.length === 0 ? (
                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 text-center">
                            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                            <p className="text-gray-600 font-medium text-lg">No orders ready for pickup near you.</p>
                            <p className="text-gray-400 mt-2">Check back in a few minutes.</p>
                        </div>
                    ) : (
                        <div className="space-y-4 pt-2">
                            {availableOrders.map(order => (
                                <AvailableOrderList key={order.id} order={order} onAccept={handleAcceptDelivery} />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default DeliveryDashboard;
