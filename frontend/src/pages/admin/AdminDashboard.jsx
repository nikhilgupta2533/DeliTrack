import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from '../../api/axiosConfig';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/analytics/system');
                setStats(response.data);
            } catch (err) {
                setError('Failed to load system analytics.');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="p-8 text-center text-gray-500">Loading system metrics...</div>;
    if (error) return <div className="p-8 text-red-500 text-center">{error}</div>;

    // Formatting data for the chart
    const chartData = [
        { name: 'Revenue', value: stats.totalRevenue, color: '#EA580C' },
        { name: 'Orders', value: stats.totalOrders, color: '#10B981' },
        { name: 'Users', value: stats.activeUsers, color: '#3B82F6' },
        { name: 'Restaurants', value: stats.totalRestaurants, color: '#8B5CF6' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">System Administration</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Revenue" value={`$${stats.totalRevenue.toFixed(2)}`} icon="💰" color="bg-orange-50 text-orange-600" />
                <StatCard title="Total Orders" value={stats.totalOrders} icon="📦" color="bg-green-50 text-green-600" />
                <StatCard title="Active Users" value={stats.activeUsers} icon="👥" color="bg-blue-50 text-blue-600" />
                <StatCard title="Restaurants" value={stats.totalRestaurants} icon="🏪" color="bg-purple-50 text-purple-600" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6 text-gray-800">Key Performance Indicators</h2>
                <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-2">
            <span className="text-gray-500 font-medium text-sm">{title}</span>
            <span className={`text-xl p-2 rounded-lg ${color}`}>{icon}</span>
        </div>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
    </div>
);

export default AdminDashboard;
