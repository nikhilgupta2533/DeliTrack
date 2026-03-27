import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

import Home from './pages/customer/Home';
import RestaurantDetails from './pages/customer/RestaurantDetails';
import Checkout from './pages/customer/Checkout';
import OrderConfirmation from './pages/customer/OrderConfirmation';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import RestaurantSetup from './pages/owner/RestaurantSetup';
import MenuManager from './pages/owner/MenuManager';
import OrderManager from './pages/owner/OrderManager';
import DeliveryDashboard from './pages/delivery/DeliveryDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import NotFound from './pages/common/NotFound';
import ErrorBoundary from './components/common/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <MainLayout>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/restaurant/:id" element={<RestaurantDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Customer Routes */}
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_CUSTOMER', 'ROLE_USER']}>
                    <Checkout />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/order-confirmation/:id"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_CUSTOMER', 'ROLE_USER']}>
                    <OrderConfirmation />
                  </ProtectedRoute>
                }
              />

              {/* Owner Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                    <OwnerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/setup"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                    <RestaurantSetup />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/menu"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                    <MenuManager />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/orders"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_OWNER']}>
                    <OrderManager />
                  </ProtectedRoute>
                }
              />

              {/* Delivery Routes */}
              <Route
                path="/deliveries"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_DELIVERY']}>
                    <DeliveryDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </MainLayout>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
