import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import FloatingOrderButton from './components/FloatingOrderButton';
import PageBackground from './components/PageBackground';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import TrackOrder from './pages/TrackOrder';
import PageNotFound from './pages/PageNotFound';
import Admin from './pages/Admin';
import { CartProvider } from './context/CartContext';
import { Toaster } from 'react-hot-toast';
import ChatBot from './components/ChatBot';

function AppContent() {
  const location = useLocation();

  return (
    <>
      <PageBackground />
      <div className="relative min-h-screen text-on-surface font-body" style={{ zIndex: 2 }}>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/track" element={<TrackOrder />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        <Footer />
        <BottomNav />
        <FloatingOrderButton />
        <ChatBot />
      </div>
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
      <Toaster 
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
          },
          success: {
            style: {
              background: '#4ade80',
              color: '#000',
              fontWeight: 'bold',
            },
          },
        }}
      />
    </CartProvider>
  );
}
