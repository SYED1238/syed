import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Compare from './pages/Compare';
import Wishlist from './pages/Wishlist';
import ProductDetails from './pages/ProductDetails';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import { useStore } from './store/useStore';

export default function App() {
  const theme = useStore((s) => s.theme);

  return (
    <div className={`app ${theme}`}>
      <BrowserRouter>
        <CustomCursor />
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </AnimatePresence>
        <Toaster position="bottom-right" />
      </BrowserRouter>
    </div>
  );
}
