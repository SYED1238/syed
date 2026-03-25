import { motion } from 'framer-motion';
import { FaMoon, FaSun, FaShoppingBag } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const [shrink, setShrink] = useState(false);
  const { theme, setTheme, cart } = useStore();

  useEffect(() => {
    const onScroll = () => setShrink(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav layout className={`nav glass ${shrink ? 'shrink' : ''}`}>
      <Link to="/" className="logo">NovaCart</Link>
      <div className="nav-links">
        <Link to="/compare">Compare</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
      <div className="nav-actions">
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>
        <Link to="/cart" className="floating-cart">
          <FaShoppingBag />
          <motion.span key={cart.length} initial={{ scale: 0.6 }} animate={{ scale: 1.05 }}>
            {cart.reduce((acc, i) => acc + i.quantity, 0)}
          </motion.span>
        </Link>
      </div>
    </motion.nav>
  );
}
