import Product from '../models/Product.js';

export const listProducts = async (req, res) => {
  const {
    page = 1,
    limit = 12,
    q,
    category,
    brand,
    minPrice = 0,
    maxPrice = Number.MAX_SAFE_INTEGER,
    rating = 0,
    sort = 'newest'
  } = req.query;

  const filter = {
    price: { $gte: Number(minPrice), $lte: Number(maxPrice) },
    rating: { $gte: Number(rating) }
  };

  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (brand) filter.brand = brand;

  const sortMap = {
    newest: { createdAt: -1 },
    low: { price: 1 },
    high: { price: -1 },
    rating: { rating: -1 }
  };

  const products = await Product.find(filter)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit))
    .sort(sortMap[sort] || sortMap.newest);

  const total = await Product.countDocuments(filter);
  const facets = await Product.aggregate([
    {
      $group: {
        _id: null,
        categories: { $addToSet: '$category' },
        brands: { $addToSet: '$brand' }
      }
    }
  ]);

  res.json({
    products,
    total,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    facets: facets[0] || { categories: [], brands: [] }
  });
};

export const productSuggestions = async (req, res) => {
  const q = req.query.q || '';
  if (!q.trim()) return res.json([]);

  const suggestions = await Product.find(
    { title: { $regex: q, $options: 'i' } },
    { title: 1, brand: 1, category: 1 }
  ).limit(8);

  res.json(suggestions);
};

export const createProduct = async (req, res) => {
  const created = await Product.create(req.body);
  res.status(201).json(created);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product removed' });
};

export const productDetails = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const relatedProducts = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const related = await Product.find({
    _id: { $ne: product._id },
    $or: [{ category: product.category }, { brand: product.brand }]
  }).limit(6);

  res.json(related);
};
