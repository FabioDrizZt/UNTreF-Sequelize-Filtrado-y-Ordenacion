const { Op } = require('sequelize');
const Product = require('../models/product');

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      order: [['ProductName', 'ASC']]
    });
    if (products.length === 0) {
      res.status(404).send({ error: 'No products found' });
      return;
    }
    res.json(products);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
      res.status(404).send({ error: 'Product not found' });
      return;
    }
    res.json(product);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductByName = async (req, res) => {
  try {
    const { name } = req.params;
    const product = await Product.findOne({ where: { ProductName: name } });
    if (!product) {
      res.status(404).send({ error: 'Product not found' });
      return;
    }
    res.json(product);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductByCategory = async (req, res) => {
  try {
    const { CategoryID } = req.params;
    const products = await Product.findAll({ where: { CategoryID } });
    if (products.length === 0) {
      res.status(404).send({ error: 'Products not found' });
      return;
    }
    res.json(products);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductsByQuery = async (req, res) => {
  try {
    const { query } = req.params;
    const products = await Product.findAll({
      where:
      {
        [Op.or]: [
          { ProductName: { [Op.like]: `%${query}%` } }/* ,
          { SupplierID: { [Op.like]: `%${query}%` } },
          { CategoryID: { [Op.like]: `%${query}%` } },
          { QuantityPerUnit: { [Op.like]: `%${query}%` } },
          { UnitPrice: { [Op.like]: `%${query}%` } },
          { UnitsInStock: { [Op.like]: `%${query}%` } },
          { UnitsOnOrder: { [Op.like]: `%${query}%` } },
          { ReorderLevel: { [Op.like]: `%${query}%` } },
          { Discontinued: { [Op.like]: `%${query}%` } } */
        ]
      }
    });
    if (products.length === 0) {
      res.status(404).send({ error: 'Products not found' });
      return;
    }
    res.json(products);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductsByPrice = async (req, res) => {
  try {
    const { minPrice, maxPrice } = req.params;
    const products = await Product.findAll({
      where:
      {
        UnitPrice: { [Op.between]: [minPrice, maxPrice] }
      },
      order: [['UnitPrice', 'ASC']]
    });
    if (products.length === 0) {
      res.status(404).send({ error: 'Products not found' });
      return;
    }
    res.json(products);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  getProductByName,
  getProductByCategory,
  getProductsByQuery,
  getProductsByPrice
}