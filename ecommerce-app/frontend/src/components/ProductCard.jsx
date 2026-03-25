import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';
import toast from 'react-hot-toast';
import api from '../api/client';

export default function ProductCard({ product }) {
  const { addToCart, toggleCompare } = useStore();

  const add = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart`);
  };

  const wishlist = async () => {
    try {
      await api.post(`/users/wishlist/${product._id}`);
      toast.success('Wishlist updated');
    } catch {
      toast.error('Login required for wishlist');
    }
  };

  return (
    <motion.article
      className="product-card glass"
      whileHover={{ rotateX: 6, rotateY: -6, y: -8 }}
      transition={{ type: 'spring', stiffness: 180 }}
    >
      <Link to={`/products/${product._id}`}>
        <img loading="lazy" src={product.images?.[0]} alt={product.title} />
      </Link>
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <div className="row">
        <button onClick={add}>Add to cart</button>
        <button onClick={() => toggleCompare(product)}>Compare</button>
      </div>
      <button onClick={wishlist}>♡ Wishlist</button>
    </motion.article>
  );
}
