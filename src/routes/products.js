const router = require('express').Router();
const { getAllProducts, getProductById, getProductByName, getProductByCategory, getProductsByQuery, getProductsByPrice } = require('../controllers/products');

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.get('/name/:name', getProductByName);
router.get('/category/:CategoryID', getProductByCategory);
router.get('/buscar/:query', getProductsByQuery);
router.get('/price/:minPrice/:maxPrice', getProductsByPrice);

module.exports = router;