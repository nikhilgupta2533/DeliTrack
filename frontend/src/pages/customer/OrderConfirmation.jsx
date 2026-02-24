import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../api/axiosConfig';

const OrderConfirmation = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await api.get(`/orders/${id}`);
                setOrder(response.data);
            } catch (err) {
                setError('Could not verify order status.');
            } finally {
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="max-w-3xl mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-red-600 mb-4">{error || 'Order not found'}</h2>
                <Link to="/" className="inline-block mt-4 bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition">
                    Return to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-16 text-center bg-white rounded-lg shadow-sm border border-gray-100 my-8">
            <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
            <p className="text-gray-600 text-lg mb-8">Thank you for your order. We are preparing it now.</p>

            <div className="bg-gray-50 rounded-lg p-6 max-w-lg mx-auto text-left mb-8 border border-gray-200">
                <div className="flex justify-between border-b pb-4 mb-4">
                    <span className="text-gray-500 font-medium">Order ID</span>
                    <span className="font-bold text-gray-900">#{order.id}</span>
                </div>
                <div className="flex justify-between border-b pb-4 mb-4">
                    <span className="text-gray-500 font-medium">Status</span>
                    <span className="font-bold text-orange-600 tracking-wide">{order.status}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-gray-500 font-medium">Total Paid</span>
                    <span className="font-bold text-gray-900">${order.totalAmount?.toFixed(2)}</span>
                </div>
            </div>

            <div className="space-x-4">
                <Link to="/my-orders" className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-lg shadow-sm transition">
                    Track Order
                </Link>
                <Link to="/" className="inline-block bg-white text-orange-600 border border-orange-600 hover:bg-orange-50 font-semibold py-3 px-8 rounded-lg shadow-sm transition">
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default OrderConfirmation;
