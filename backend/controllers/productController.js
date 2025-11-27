const Product = require('../models/productModel');

exports.getProducts = async (req, res) => {
  const { page = 1, limit = 10, category, size, minPrice, maxPrice, search } = req.query;
  const query = {};

  if (category) query.category = category;
  if (size) query.sizes = size;
  if (minPrice) query.price = { ...query.price, $gte: minPrice };
  if (maxPrice) query.price = { ...query.price, $lte: maxPrice };
  if (search) query.$or = [
    { name: { $regex: search, $options: 'i' } },
    { description: { $regex: search, $options: 'i' } }
  ];

  try {
    const products = await Product.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const count = await Product.countDocuments(query);
    res.json({ products, totalPages: Math.ceil(count / limit), currentPage: Number(page) });
  } catch (err) {
    res.status(500).json(err);
  }
};
