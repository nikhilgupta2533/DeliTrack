import React, { useState } from 'react';

const AvailableOrderList = ({ order, onAccept }) => {
    const [isAccepting, setIsAccepting] = useState(false);

    const handleAccept = async () => {
        setIsAccepting(true);
        await onAccept(order.id);
        setIsAccepting(false);
    };

    return (
        <div className="bg-white p-5 rounded-lg shadow-sm mb-4 border border-gray-100 hover:shadow-md transition">
            <div className="flex flex-col md:flex-row justify-between md:items-center">
                <div className="mb-4 md:mb-0">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-lg text-gray-900">Order #{order.id}</span>
                        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-purple-100 text-purple-800 border border-purple-200">
                            Ready for Pickup
                        </span>
                    </div>

                    <div className="flex items-center text-gray-600 text-sm mb-2">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        <span className="font-medium text-gray-800 break-all mr-2">Restaurant #{order.restaurantId}</span>
                    </div>

                    <div className="flex items-center text-gray-600 text-sm mb-3">
                        <svg className="w-4 h-4 mr-2 min-w-[16px]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                        <span className="font-medium text-gray-800">Delivery Address #{order.deliveryAddressId}</span>
                    </div>

                    <div className="text-sm font-bold text-gray-900">Est. Earning: $5.00 Base</div>
                </div>

                <div className="flex flex-col items-center md:items-end">
                    <button
                        onClick={handleAccept}
                        disabled={isAccepting}
                        className="w-full md:w-auto bg-green-600 text-white font-bold py-3 px-8 rounded hover:bg-green-700 transition"
                    >
                        {isAccepting ? 'Assigning...' : 'Accept Delivery'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AvailableOrderList;
