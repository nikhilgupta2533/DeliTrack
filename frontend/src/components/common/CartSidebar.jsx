import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../../store/useCartStore';

const CartSidebar = () => {
    const { items, addItem, removeItem, getTotalPrice, restaurantId } = useCartStore();
    const navigate = useNavigate();

    if (items.length === 0) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-4 md:relative md:w-80 md:border-l md:border-t-0 md:shadow-none md:h-[calc(100vh-64px)] overflow-y-auto shrink-0 flex flex-col z-40">
            <h3 className="font-bold text-lg mb-4 hidden md:block text-gray-800 border-b pb-2">Your Order</h3>

            <div className="flex-grow hidden md:block space-y-4 mb-4">
                {items.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2 border-dashed">
                        <div className="flex-1 pr-2">
                            <span className="font-medium text-gray-800 block line-clamp-1">{item.name}</span>
                            <span className="text-gray-500">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg px-2 py-1 ml-2">
                            <button onClick={() => removeItem(item.id)} className="text-gray-600 hover:text-red-500 transition w-5 h-5 flex items-center justify-center font-bold">
                                -
                            </button>
                            <span className="font-semibold text-gray-700 w-4 text-center">{item.quantity}</span>
                            <button onClick={() => addItem(item, restaurantId)} className="text-gray-600 hover:text-green-500 transition w-5 h-5 flex items-center justify-center font-bold">
                                +
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-auto md:pt-4 flex flex-col gap-3">
                <div className="flex justify-between items-center px-1">
                    <span className="font-semibold text-gray-700">Total ({items.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                    <span className="font-bold text-xl text-gray-900">${getTotalPrice().toFixed(2)}</span>
                </div>
                <button
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700 transition duration-200 shadow-sm text-lg"
                >
                    Checkout
                </button>
            </div>
        </div>
    );
};

export default CartSidebar;
