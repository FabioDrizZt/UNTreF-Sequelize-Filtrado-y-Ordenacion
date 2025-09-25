const Product = require('../models/product');

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    const productsData = products.map(product => product.dataValues);
    res.json(productsData);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}

module.exports = {
  getAllProducts
}