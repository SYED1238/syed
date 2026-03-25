import { useMemo } from 'react';
import { useStore } from '../store/useStore';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, updateQty } = useStore();
  const subtotal = useMemo(() => cart.reduce((s, i) => s + i.price * i.quantity, 0), [cart]);

  return (
    <section className="container">
      <h2>Your Cart</h2>
      {cart.map((item) => (
        <motion.div key={item._id} layout className="cart-item glass">
          <img src={item.images?.[0]} alt={item.title} />
          <div>
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
          <input type="number" min="0" value={item.quantity} onChange={(e) => updateQty(item._id, Number(e.target.value))} />
        </motion.div>
      ))}
      <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
      <Link to="/checkout" className="btn">Proceed to Checkout</Link>
    </section>
  );
}
