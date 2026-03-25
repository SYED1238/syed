import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { stringify } from 'csv-stringify/sync';

export const dashboardStats = async (req, res) => {
  const [users, products, orders] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.find()
  ]);

  const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const salesByDay = orders.reduce((acc, o) => {
    const day = o.createdAt.toISOString().split('T')[0];
    acc[day] = (acc[day] || 0) + o.total;
    return acc;
  }, {});

  res.json({
    users,
    products,
    orders: orders.length,
    revenue,
    salesByDay
  });
};

export const exportOrdersCsv = async (req, res) => {
  const orders = await Order.find().populate('user', 'email').lean();
  const rows = orders.map((o) => ({
    id: o._id,
    email: o.user?.email || '-',
    total: o.total,
    status: o.status,
    paymentStatus: o.paymentStatus,
    createdAt: o.createdAt
  }));

  const csv = stringify(rows, { header: true });
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=orders.csv');
  res.send(csv);
};
