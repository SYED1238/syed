import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  title: String,
  quantity: Number,
  price: Number,
  variant: {
    size: String,
    color: String
  }
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    items: [orderItemSchema],
    subtotal: Number,
    tax: Number,
    shippingFee: Number,
    discount: Number,
    total: Number,
    status: { type: String, default: 'processing' },
    shippingAddress: Object,
    paymentIntentId: String,
    paymentStatus: { type: String, default: 'pending' }
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
