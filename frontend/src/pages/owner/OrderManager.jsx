import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axiosConfig';
import OrderRow from '../../components/owner/OrderRow';

const OrderManager = () => {
    const { user } = useAuth();
    const [restaurant, setRestaurant] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const resResponse = await api.get(`/restaurants/owner/${user.id}`);
                if (resResponse.data && resResponse.data.length > 0) {
                    const ownerRestaurant = resResponse.data[0];
                    setRestaurant(ownerRestaurant);

                    const ordersResponse = await api.get(`/orders/restaurant/${ownerRestaurant.id}`);
                    setOrders(ordersResponse.data.content || ordersResponse.data);
                } else {
                    setError('No restaurant found. Please configure your restaurant first.');
                }
            } catch (err) {
                setError('Failed to load active orders.');
            } finally {
                setLoading(false);
            }
        };
        if (user?.id) fetchOrders();

        // Optional: Setup WebSocket to listen for `/topic/orders/{restaurant.id}` here
    }, [user]);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const response = await api.put(`/orders/${orderId}/status?status=${newStatus}`);
            setOrders(orders.map(order => order.id === orderId ? { ...order, status: response.data.status } : order));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to update order status');
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-500">Loading your orders...</div>;
    if (error) return <div className="p-8 text-red-500 text-center">{error}</div>;

    const activeOrders = orders.filter(o => !['DELIVERED', 'CANCELLED'].includes(o.status));
    const pastOrders = orders.filter(o => ['DELIVERED', 'CANCELLED'].includes(o.status));

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Live Orders - {restaurant?.name}</h1>

            <div className="mb-12">
                <h2 className="text-xl font-bold mb-4 text-gray-700 pb-2 border-b-2 border-orange-200">Active Kitchen Queue</h2>
                {activeOrders.length === 0 ? (
                    <p className="text-gray-500 p-8 text-center bg-gray-50 rounded-lg">No active orders currently waiting. Relax and prep your station!</p>
                ) : (
                    <div className="space-y-4">
                        {activeOrders.map(order => (
                            <OrderRow key={order.id} order={order} onStatusChange={handleStatusChange} />
                        ))}
                    </div>
                )}
            </div>

            <div className="opacity-80">
                <h2 className="text-xl font-bold mb-4 text-gray-700 pb-2 border-b-2 border-gray-200">Order History</h2>
                {pastOrders.length === 0 ? (
                    <p className="text-gray-500 p-8 text-center bg-gray-50 rounded-lg">No historical orders yet.</p>
                ) : (
                    <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                        {pastOrders.map(order => (
                            <div key={order.id} className="flex justify-between items-center bg-white p-3 rounded shadow-sm">
                                <div>
                                    <span className="font-bold text-gray-700mr-2">#{order.id}</span>
                                    <span className={`px-2 py-0.5 rounded text-xs ml-2 ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <div className="font-medium text-gray-900">${order.totalAmount?.toFixed(2)}</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderManager;
