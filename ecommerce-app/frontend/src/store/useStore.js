import { create } from 'zustand';

export const useStore = create((set, get) => ({
  theme: localStorage.getItem('theme') || 'dark',
  cart: [],
  compare: [],
  search: '',
  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    set({ theme });
  },
  addToCart: (item) => {
    const cart = get().cart;
    const existing = cart.find((c) => c._id === item._id);
    if (existing) {
      set({ cart: cart.map((c) => (c._id === item._id ? { ...c, quantity: c.quantity + 1 } : c)) });
    } else {
      set({ cart: [...cart, { ...item, quantity: 1 }] });
    }
  },
  updateQty: (id, quantity) =>
    set({ cart: get().cart.map((i) => (i._id === id ? { ...i, quantity } : i)).filter((i) => i.quantity > 0) }),
  toggleCompare: (product) => {
    const compare = get().compare;
    const exists = compare.some((p) => p._id === product._id);
    if (exists) set({ compare: compare.filter((p) => p._id !== product._id) });
    else if (compare.length < 3) set({ compare: [...compare, product] });
  },
  setSearch: (search) => set({ search })
}));
