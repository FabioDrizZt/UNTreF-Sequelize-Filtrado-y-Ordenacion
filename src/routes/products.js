const router = require('express').Router();
const { getAllProducts, getProductById, getProductByName, getProductByCategory } = require('../controllers/products');

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.get('/name/:name', getProductByName);
router.get('/category/:CategoryID', getProductByCategory);

module.exports = router;