import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

dotenv.config();
await connectDB();

await Product.deleteMany();
await User.deleteMany();

const adminPass = await bcrypt.hash('Admin@123', 10);
const userPass = await bcrypt.hash('User@123', 10);

await User.create([
  { name: 'Admin User', email: 'admin@example.com', password: adminPass, role: 'admin' },
  { name: 'Test Shopper', email: 'user@example.com', password: userPass, role: 'user' }
]);

await Product.create([
  {
    title: 'Aurora Smartwatch X',
    description: 'AMOLED display, health sensors, and premium build.',
    category: 'Wearables',
    brand: 'Aurora',
    price: 199,
    stock: 50,
    rating: 4.6,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30'],
    variants: [
      { size: '42mm', color: 'Black', stock: 18, price: 199 },
      { size: '46mm', color: 'Silver', stock: 12, price: 229 }
    ]
  },
  {
    title: 'Nimbus Pro Headphones',
    description: 'Noise cancellation with immersive spatial audio.',
    category: 'Audio',
    brand: 'Nimbus',
    price: 149,
    stock: 80,
    rating: 4.8,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e'],
    variants: [{ size: 'Standard', color: 'Midnight', stock: 40, price: 149 }],
    flashSaleEndsAt: new Date(Date.now() + 1000 * 60 * 60 * 48)
  }
]);

console.log('Seed complete');
process.exit(0);
