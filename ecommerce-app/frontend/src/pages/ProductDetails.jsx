import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/client';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [angle, setAngle] = useState(0);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
    api.get(`/products/${id}/related`).then(({ data }) => setRelated(data));
    api.post(`/users/recently-viewed/${id}`).catch(() => {});
  }, [id]);

  useEffect(() => {
    const timer = setInterval(() => setAngle((a) => (a + 8) % 360), 150);
    return () => clearInterval(timer);
  }, []);

  if (!product) return <section className="container">Loading...</section>;

  return (
    <section className="container">
      <div className="details glass">
        <img
          src={product.images?.[0]}
          alt={product.title}
          style={{ transform: `rotateY(${angle}deg)` }}
          className="viewer"
        />
        <div>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p>${product.price}</p>
          <div className="zoom-box">
            <img src={product.images?.[0]} alt="zoom" className="zoom-image" />
          </div>
        </div>
      </div>
      <h3>Related Products</h3>
      <div className="product-grid">
        {related.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>
    </section>
  );
}
