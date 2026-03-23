const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
        name: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
      : {};

    let category = {};
    if (req.query.category && req.query.category !== "") {
      const categories = req.query.category.split(',');
      category = { category: { $in: categories } };
    }

    const price = req.query.price && req.query.price.includes('-')
      ? {
        price: {
          $gte: Number(req.query.price.split('-')[0]) || 0,
          $lte: Number(req.query.price.split('-')[1]) || 10000,
        },
      }
      : {};

    const products = await Product.find({ ...keyword, ...category, ...price });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const mongoose = require('mongoose');
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
};
