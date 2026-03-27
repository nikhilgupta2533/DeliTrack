import React from 'react';

const SkeletonCard = () => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-200 w-full" />
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <div className="h-6 bg-gray-200 rounded w-2/3" />
                    <div className="h-6 bg-gray-200 rounded w-12" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
                <div className="flex justify-between items-center">
                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
