import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  size: String,
  color: String,
  stock: Number,
  price: Number
});

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  comment: String,
  rating: { type: Number, min: 1, max: 5 }
});

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    category: String,
    brand: String,
    price: Number,
    stock: Number,
    images: [String],
    variants: [variantSchema],
    reviews: [reviewSchema],
    flashSaleEndsAt: Date,
    rating: { type: Number, default: 0 }
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', brand: 'text', category: 'text' });

export default mongoose.model('Product', productSchema);
