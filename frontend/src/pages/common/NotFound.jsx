import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="text-9xl font-extrabold text-orange-600 mb-4 animate-bounce">
                404
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Oops! Page Not Found
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-md">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link
                to="/"
                className="bg-orange-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-700 transition shadow-lg hover:shadow-orange-200"
            >
                Go Back Home
            </Link>
        </div>
    );
};

export default NotFound;
