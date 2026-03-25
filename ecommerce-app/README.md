# NovaCart — Advanced E-Commerce Platform

Production-oriented full-stack e-commerce starter with animated React frontend and Node/Express/Mongo backend.

## 1) Project Folder Structure

```text
ecommerce-app/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seeds/seed.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/client.js
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/useStore.js
│   │   ├── styles/global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json
└── README.md
```

## 2) Frontend
- React + Vite + Framer Motion + Zustand + Recharts + Toasts.
- Features included:
  - Responsive glassmorphism UI with dark/light mode.
  - Animated navbar (shrink on scroll).
  - Custom cursor.
  - Parallax hero.
  - Animated 3D-like product cards.
  - Skeleton loading.
  - Infinite-scroll product loading.
  - Live floating cart count animation.
  - Search suggestions + advanced sort/category/brand filters.
  - Product details page with zoom and 360° spin simulation.
  - Compare and wishlist pages.
  - Auth, dashboard, cart, checkout and admin analytics pages.

## 3) Backend
- Node.js + Express + MongoDB (Mongoose) with clean modular MVC architecture.
- JWT auth with role-based middleware.
- API rate limiting + centralized error middleware.
- Product CRUD, search, filtering, related products.
- Orders with coupon/tax/shipping calculation.
- Admin stats + CSV export.
- Stripe PaymentIntent endpoint (test mode) + frontend Stripe Elements checkout flow.
- Mocked forgot-password and order confirmation email logic.

## 4) Database Schema
- `User`: name, email, password hash, role, addresses[], wishlist[], recentlyViewed[]
- `Product`: metadata, images[], variants[], reviews[], flash sale, rating, stock
- `Order`: items[], pricing breakdown, shipping, payment status, order status

## 5) Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB local instance or Atlas URI

### Environment

`backend/.env`
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/advanced_ecommerce
JWT_SECRET=super_secure_jwt_secret
STRIPE_SECRET_KEY=sk_test_replace_me
```

`frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_replace_me
```

## 6) How to Run Locally

```bash
cd ecommerce-app
npm install
npm run seed --workspace backend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## 7) Example Test User Credentials

- Admin: `admin@example.com` / `Admin@123`
- User: `user@example.com` / `User@123`

## 8) Sample Product Data

Seed file includes 2 products with variants, brands, categories, images, rating and flash sale timer.
See: `backend/src/seeds/seed.js`

---

## Suggested Next Production Enhancements
- Real SMTP provider integration.
- Webhook-based Stripe verification.
- Redis cache layer for search/suggestions.
- Unit/integration/E2E test suites.
- Object storage for product media.
