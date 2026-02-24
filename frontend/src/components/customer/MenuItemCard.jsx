import React from 'react';

const MenuItemCard = ({ item, onAddToCart }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col sm:flex-row h-full">
            {item.imageUrl && (
                <div className="sm:w-32 sm:h-auto h-48 flex-shrink-0">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                </div>
            )}
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start">
                    <h4 className="text-lg font-bold text-gray-800">{item.name}</h4>
                    <span className="font-semibold text-orange-600">${item.price.toFixed(2)}</span>
                </div>
                <p className="text-gray-500 text-sm mt-1 mb-4 flex-grow line-clamp-2 sm:line-clamp-3">{item.description}</p>
                <button
                    onClick={() => onAddToCart(item)}
                    className="mt-auto w-full sm:w-auto px-4 py-2 bg-white border border-orange-600 text-orange-600 rounded font-semibold hover:bg-orange-50 transition duration-200"
                >
                    + Add to Cart
                </button>
            </div>
        </div>
    );
};

export default MenuItemCard;
