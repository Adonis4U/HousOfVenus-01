import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { VenusProfileProvider } from '@/contexts/VenusProfileContext';
import { CartProvider } from '@/contexts/CartContext';
import { WishlistProvider } from '@/contexts/WishlistContext';
import { MainLayout } from '@/components/layout/MainLayout';
import { HelmetProvider } from 'react-helmet-async';

// Pages
import HomePage from '@/pages/HomePage';
import ShopPage from '@/pages/ShopPage';
import ProductPage from '@/pages/ProductPage';
import CollectionsPage from '@/pages/CollectionsPage';
import CollectionDetailsPage from '@/pages/CollectionDetailsPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import LookbookPage from '@/pages/LookbookPage';
import BlogPage from '@/pages/BlogPage';
import AboutPage from '@/pages/AboutPage';
import VenusCalculatorPage from '@/pages/VenusCalculatorPage';
import NotFoundPage from '@/pages/NotFoundPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import AccountPage from '@/pages/AccountPage';
import AdminPage from '@/pages/AdminPage';

import { AuthProvider } from '@/hooks/useAuth';

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <HelmetProvider>
                <LanguageProvider>
                    <AuthProvider>
                        <VenusProfileProvider>
                            <CartProvider>
                                <WishlistProvider>
                                    <ThemeProvider defaultTheme="dark" storageKey="hov-theme">
                                        <BrowserRouter>
                                            <MainLayout>
                                                <Routes>
                                                    <Route path="/" element={<HomePage />} />
                                                    <Route path="/shop" element={<ShopPage />} />
                                                    <Route path="/product/:id" element={<ProductPage />} />
                                                    <Route path="/collections" element={<CollectionsPage />} />
                                                    <Route path="/collections/:slug" element={<CollectionDetailsPage />} />
                                                    <Route path="/cart" element={<CartPage />} />
                                                    <Route path="/checkout" element={<CheckoutPage />} />
                                                    <Route path="/lookbook" element={<LookbookPage />} />
                                                    <Route path="/blog" element={<BlogPage />} />
                                                    <Route path="/about" element={<AboutPage />} />
                                                    <Route path="/venus-calculator" element={<VenusCalculatorPage />} />
                                                    <Route path="/login" element={<LoginPage />} />
                                                    <Route path="/register" element={<RegisterPage />} />
                                                    <Route path="/account" element={<AccountPage />} />
                                                    <Route path="/admin" element={<AdminPage />} />
                                                    <Route path="*" element={<NotFoundPage />} />
                                                </Routes>
                                            </MainLayout>
                                        </BrowserRouter>
                                    </ThemeProvider>
                                </WishlistProvider>
                            </CartProvider>
                        </VenusProfileProvider>
                    </AuthProvider>
                </LanguageProvider>
            </HelmetProvider>
        </QueryClientProvider>
    );
}

export default App;
