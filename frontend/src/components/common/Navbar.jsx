import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    const isOwner = user?.roles?.includes('ROLE_OWNER');
    const isCustomer = user?.roles?.includes('ROLE_CUSTOMER') || user?.roles?.includes('ROLE_USER');
    const isDelivery = user?.roles?.includes('ROLE_DELIVERY');

    return (
        <nav className="bg-orange-600 text-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="text-2xl font-bold italic tracking-tight">Delitrack</Link>

                    <div className="hidden md:flex space-x-6 items-center">
                        <Link to="/" className="hover:text-orange-200 transition">Restaurants</Link>
                        {user ? (
                            <>
                                {isOwner && <Link to="/dashboard" className="hover:text-orange-200 flex transition">Dashboard</Link>}
                                {isCustomer && <Link to="/my-orders" className="hover:text-orange-200 flex transition">My Orders</Link>}
                                {isDelivery && <Link to="/deliveries" className="hover:text-orange-200 flex transition">Deliveries</Link>}
                                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-orange-400">
                                    <span className="text-sm font-medium">{user.username}</span>
                                    <button
                                        onClick={logout}
                                        className="bg-white text-orange-600 px-4 py-1.5 rounded-full font-semibold hover:bg-orange-50 transition shadow-sm text-sm"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="hover:text-orange-200 transition font-medium">Log In</Link>
                                <Link to="/register" className="bg-white text-orange-600 px-5 py-1.5 rounded-full font-semibold hover:bg-orange-50 transition shadow-sm">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
