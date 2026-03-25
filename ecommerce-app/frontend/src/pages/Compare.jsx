import { useStore } from '../store/useStore';

export default function Compare() {
  const { compare } = useStore();

  return (
    <section className="container">
      <h2>Product Comparison</h2>
      {compare.length === 0 && <p>Add products to compare from cards.</p>}
      <div className="compare-grid">
        {compare.map((p) => (
          <article key={p._id} className="glass compare-card">
            <h3>{p.title}</h3>
            <p>Price: ${p.price}</p>
            <p>Brand: {p.brand || '-'}</p>
            <p>Category: {p.category || '-'}</p>
            <p>Rating: {p.rating || 0}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
