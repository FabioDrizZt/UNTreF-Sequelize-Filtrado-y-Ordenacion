const { Op } = require('sequelize');
const ProductCategory = require('../models/productCategory');

const getAllProductCategories = async (req, res) => {
  try {
    const productCategories = await ProductCategory.findAll({
      order: [['CategoryName', 'ASC']]
    });
    if (productCategories.length === 0) {
      res.status(404).send({ error: 'No product categories found' });
      return;
    }
    res.json(productCategories);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const productCategory = await ProductCategory.findByPk(id);
    if (!productCategory) {
      res.status(404).send({ error: 'Product category not found' });
      return;
    }
    res.json(productCategory);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}
const getProductCategoryByName = async (req, res) => {
  try {
    const { name } = req.params;
    const productsByCategory = await ProductCategory.findAll({ where: { CategoryName: name } });
    if (productsByCategory.length === 0) {
      res.status(404).send({ error: 'Product category not found' });
      return;
    }
    res.json(productsByCategory);
  } catch (error) {
    res.status(500).send({ error: 'Server is not running', description: error.message });
  }
}

module.exports = {
  getAllProductCategories,
  getProductCategoryById,
  getProductCategoryByName
}