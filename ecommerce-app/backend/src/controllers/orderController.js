import Order from '../models/Order.js';
import Product from '../models/Product.js';

const TAX_RATE = 0.08;

export const createOrder = async (req, res) => {
  const { items, shippingAddress, shippingOption = 'standard', couponCode } = req.body;

  const hydrated = await Promise.all(
    items.map(async (i) => {
      const product = await Product.findById(i.product);
      if (!product) throw new Error('Invalid product in cart');
      return {
        product: product._id,
        title: product.title,
        quantity: i.quantity,
        price: product.price,
        variant: i.variant
      };
    })
  );

  const subtotal = hydrated.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const discount = couponCode === 'SAVE10' ? subtotal * 0.1 : 0;
  const shippingFee = shippingOption === 'express' ? 18 : 6;
  const tax = (subtotal - discount) * TAX_RATE;
  const total = subtotal - discount + tax + shippingFee;

  const order = await Order.create({
    user: req.user.id,
    items: hydrated,
    shippingAddress,
    subtotal,
    discount,
    tax,
    shippingFee,
    total
  });

  res.status(201).json(order);
};

export const myOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const allOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};
