import User from '../models/User.js';

export const myProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password').populate('wishlist recentlyViewed');
  res.json(user);
};

export const updateAddresses = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { addresses: req.body.addresses || [] },
    { new: true }
  ).select('-password');

  res.json(user);
};

export const toggleWishlist = async (req, res) => {
  const user = await User.findById(req.user.id);
  const exists = user.wishlist.some((id) => id.toString() === req.params.productId);
  user.wishlist = exists
    ? user.wishlist.filter((id) => id.toString() !== req.params.productId)
    : [...user.wishlist, req.params.productId];
  await user.save();
  res.json(user.wishlist);
};

export const addRecentlyViewed = async (req, res) => {
  const user = await User.findById(req.user.id);
  const id = req.params.productId;
  user.recentlyViewed = [id, ...user.recentlyViewed.filter((x) => x.toString() !== id)].slice(0, 20);
  await user.save();
  res.json(user.recentlyViewed);
};
