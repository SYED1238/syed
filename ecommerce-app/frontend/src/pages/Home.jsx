import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import ParallaxHero from '../components/ParallaxHero';
import { fadeUp } from '../utils/motion';
import { useStore } from '../store/useStore';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [facets, setFacets] = useState({ categories: [], brands: [] });
  const [filters, setFilters] = useState({ category: '', brand: '', minPrice: 0, maxPrice: 10000, sort: 'newest' });
  const { search, setSearch } = useStore();

  useEffect(() => {
    const params = new URLSearchParams({
      page,
      q: search,
      category: filters.category,
      brand: filters.brand,
      minPrice: String(filters.minPrice),
      maxPrice: String(filters.maxPrice),
      sort: filters.sort
    });

    setLoading(true);
    api.get(`/products?${params.toString()}`).then(({ data }) => {
      setProducts((prev) => (page === 1 ? data.products : [...prev, ...data.products]));
      setFacets(data.facets);
      setLoading(false);
    });
  }, [page, search, filters]);

  useEffect(() => {
    const q = search.trim();
    if (!q) return setSuggestions([]);
    const timer = setTimeout(() => {
      api.get(`/products/suggestions/search?q=${encodeURIComponent(q)}`).then(({ data }) => setSuggestions(data));
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 && !loading) {
        setPage((p) => p + 1);
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [loading]);

  return (
    <>
      <ParallaxHero />
      <section className="container">
        <div className="filters glass">
          <input
            className="search"
            placeholder="Search products, brands, categories"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
          {!!suggestions.length && (
            <div className="suggestions glass">
              {suggestions.map((s) => <p key={s._id}>{s.title} · {s.brand}</p>)}
            </div>
          )}
          <select value={filters.category} onChange={(e) => { setPage(1); setFilters({ ...filters, category: e.target.value }); }}>
            <option value="">All Categories</option>
            {facets.categories?.filter(Boolean).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={filters.brand} onChange={(e) => { setPage(1); setFilters({ ...filters, brand: e.target.value }); }}>
            <option value="">All Brands</option>
            {facets.brands?.filter(Boolean).map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <select value={filters.sort} onChange={(e) => { setPage(1); setFilters({ ...filters, sort: e.target.value }); }}>
            <option value="newest">Newest</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <motion.div variants={fadeUp} initial="hidden" animate="show" className="product-grid">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
          {loading && Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </motion.div>
      </section>
    </>
  );
}
