
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HomePage from '@/pages/HomePage';
import ProductsPage from '@/pages/ProductsPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ProfilePage from '@/pages/ProfilePage';
import OrderHistoryPage from '@/pages/OrderHistoryPage';
import OrderTrackingPage from '@/pages/OrderTrackingPage';
import OrderConfirmationPage from '@/pages/OrderConfirmationPage';
import AdminLoginPage from '@/pages/admin/AdminLoginPage';
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage';
import AdminEmployeesPage from '@/pages/admin/AdminEmployeesPage';
import AdminSettingsPage from '@/pages/admin/AdminSettingsPage';
import OrderDetailsPage from '@/pages/admin/OrderDetailsPage';
import AdminLayout from '@/components/admin/AdminLayout';
import ProtectedAdminRoute from '@/components/admin/ProtectedAdminRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <Helmet>
            <title>Tasawak - وجهتك النهائية للتسوق</title>
            <meta name="description" content="اكتشف منتجات مذهلة بأسعار لا تقبل المنافسة. تسوق الإلكترونيات، الملابس، المنزل والحديقة، الرياضة، الكتب والمزيد." />
            <html lang="ar" dir="rtl" />
          </Helmet>
          <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 font-sans">
            <Routes>
              <Route path="/admin/*" element={
                <Routes>
                  <Route path="/login" element={<AdminLoginPage />} />
                  <Route path="/*" element={
                    <ProtectedAdminRoute>
                      <AdminLayout>
                        <Routes>
                          <Route path="/dashboard" element={<AdminDashboardPage />} />
                          <Route path="/users" element={<AdminUsersPage />} />
                          <Route path="/orders" element={<AdminOrdersPage />} />
                          <Route path="/orders/:orderId" element={<OrderDetailsPage />} />
                          <Route path="/employees" element={<AdminEmployeesPage />} />
                          <Route path="/settings" element={<AdminSettingsPage />} />
                        </Routes>
                      </AdminLayout>
                    </ProtectedAdminRoute>
                  } />
                </Routes>
              } />
              <Route path="/*" element={
                <>
                  <Header />
                  <main className="flex-grow">
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/products" element={<ProductsPage />} />
                      <Route path="/products/:id" element={<ProductDetailPage />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="/profile" element={<ProfilePage />} />
                      <Route path="/orders" element={<OrderHistoryPage />} />
                      <Route path="/order-tracking" element={<OrderTrackingPage />} />
                      <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
                    </Routes>
                  </main>
                  <Footer />
                </>
              } />
            </Routes>
          </div>
          <Toaster />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
