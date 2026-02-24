import React, { useState } from 'react';

const OrderRow = ({ order, onStatusChange }) => {
    const [isUpdating, setIsUpdating] = useState(false);

    const handleStatusChange = async (e) => {
        setIsUpdating(true);
        await onStatusChange(order.id, e.target.value);
        setIsUpdating(false);
    };

    const statusColors = {
        PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        ACCEPTED: 'bg-blue-100 text-blue-800 border-blue-200',
        PREPARING: 'bg-indigo-100 text-indigo-800 border-indigo-200',
        READY_FOR_PICKUP: 'bg-purple-100 text-purple-800 border-purple-200',
        OUT_FOR_DELIVERY: 'bg-orange-100 text-orange-800 border-orange-200',
        DELIVERED: 'bg-green-100 text-green-800 border-green-200',
        CANCELLED: 'bg-red-100 text-red-800 border-red-200',
    };

    const ownerStatuses = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY_FOR_PICKUP', 'CANCELLED'];

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm mb-3 border border-gray-100 hover:shadow-md transition">
            <div className="flex flex-col md:flex-row justify-between md:items-center">
                <div className="flex-1 mb-4 md:mb-0">
                    <div className="flex items-center gap-3 mb-1">
                        <span className="font-bold text-lg text-gray-900">#Order - {order.id}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold border ${statusColors[order.status] || 'bg-gray-100'}`}>
                            {order.status}
                        </span>
                    </div>
                    <div className="text-sm text-gray-500 mb-2">Wait Time: {new Date(order.createdAt).toLocaleTimeString()}</div>

                    <div className="bg-gray-50 p-2 rounded text-sm text-gray-700">
                        <ul className="list-disc list-inside">
                            {order.orderItems?.map(item => (
                                <li key={item.id} className="font-medium">
                                    {item.quantity}x <span className="text-gray-900">{item.menuItemId}</span> <span className="text-gray-500 font-normal">(${(item.priceAtTime * item.quantity).toFixed(2)})</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-2 font-bold text-gray-900 text-right pr-4">Total: ${order.totalAmount?.toFixed(2)}</div>
                    </div>
                </div>

                <div className="md:ml-6 flex flex-col items-start md:items-end min-w-[200px]">
                    <label className="text-xs font-medium text-gray-500 mb-1">Update Status</label>
                    <select
                        className="w-full md:w-auto border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white min-w-[150px] font-medium text-gray-700 disabled:opacity-50 appearance-none"
                        value={order.status}
                        onChange={handleStatusChange}
                        disabled={isUpdating || ['DELIVERED', 'OUT_FOR_DELIVERY'].includes(order.status)}
                    >
                        {ownerStatuses.map(status => (
                            <option key={status} value={status}>{status.replace(/_/g, ' ')}</option>
                        ))}
                    </select>
                    {['DELIVERED', 'OUT_FOR_DELIVERY'].includes(order.status) && (
                        <span className="text-xs text-orange-600 mt-2 font-medium">Driver Controlled</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderRow;
