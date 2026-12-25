import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Layout } from '@/components/layout/Layout';
import { CartProvider } from '@/context/CartContext';
import { AboutPage } from '@/pages/AboutPage';
import { CartPage } from '@/pages/CartPage';
import { CatalogPage } from '@/pages/CatalogPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { ContactsPage } from '@/pages/ContactsPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { OrderSuccessPage } from '@/pages/OrderSuccessPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';

import { AdminAuthProvider } from '@/admin/context/AdminAuthContext';
import { AdminI18nProvider } from '@/admin/context/AdminI18nContext';
import { AdminStoreProvider } from '@/admin/context/AdminStoreContext';
import { AdminThemeProvider } from '@/admin/context/AdminThemeContext';
import { ProtectedAdminRoute } from '@/admin/components/ProtectedAdminRoute';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import { AdminLoginPage } from '@/admin/pages/AdminLoginPage';
import { AdminDashboardPage } from '@/admin/pages/AdminDashboardPage';
import { AdminProductsPage } from '@/admin/pages/AdminProductsPage';
import { AdminOrdersPage } from '@/admin/pages/AdminOrdersPage';
import { AdminInquiriesPage } from '@/admin/pages/AdminInquiriesPage';
import { AdminAnalyticsPage } from '@/admin/pages/AdminAnalyticsPage';
import { AdminSettingsPage } from '@/admin/pages/AdminSettingsPage';

export default function App() {
  return (
    <CartProvider>
      <AdminI18nProvider>
        <AdminThemeProvider>
          <AdminAuthProvider>
            <AdminStoreProvider>
              <BrowserRouter>
                <Routes>
                  {/* Public Storefront */}
                  <Route element={<Layout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/product/:slug" element={<ProductDetailPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contacts" element={<ContactsPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/order-success/:orderNumber" element={<OrderSuccessPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>

                  {/* Admin Auth */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />

                  {/* Protected Admin SaaS Console */}
                  <Route
                    path="/admin"
                    element={
                      <ProtectedAdminRoute>
                        <AdminLayout />
                      </ProtectedAdminRoute>
                    }
                  >
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="products" element={<AdminProductsPage />} />
                    <Route path="orders" element={<AdminOrdersPage />} />
                    <Route path="inquiries" element={<AdminInquiriesPage />} />
                    <Route path="analytics" element={<AdminAnalyticsPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                    <Route path="*" element={<Navigate to="/admin" replace />} />
                  </Route>
                </Routes>
              </BrowserRouter>
              <Toaster
                position="bottom-right"
                richColors
                closeButton
                toastOptions={{
                  style: {
                    fontFamily: 'Inter, system-ui, sans-serif',
                  },
                }}
              />
            </AdminStoreProvider>
          </AdminAuthProvider>
        </AdminThemeProvider>
      </AdminI18nProvider>
    </CartProvider>
  );
}
