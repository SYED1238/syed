import { useEffect, useState } from 'react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/users/me').then(({ data }) => setItems(data.wishlist || []));
  }, []);

  return (
    <section className="container">
      <h2>Wishlist</h2>
      <div className="product-grid">
        {items.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>
    </section>
  );
}
