import React from 'react';
import Navbar from '../components/common/Navbar';
import CartSidebar from '../components/common/CartSidebar';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            <div className="flex flex-grow overflow-hidden relative">
                <main className="flex-grow overflow-y-auto w-full md:w-[calc(100%-20rem)] pb-24 md:pb-0">
                    {children}
                    <footer className="bg-gray-800 text-white py-6 mt-auto shrink-0 w-full">
                        <div className="max-w-7xl mx-auto px-4 text-center">
                            <p>&copy; 2026 Delitrack. All rights reserved.</p>
                        </div>
                    </footer>
                </main>
                <CartSidebar />
            </div>
        </div>
    );
};

export default MainLayout;
