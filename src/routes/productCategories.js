const router = require('express').Router();
const { getAllProductCategories, getProductCategoryById, getProductCategoryByName } = require('../controllers/productCategories');

router.get('/', getAllProductCategories);
router.get('/:id', getProductCategoryById);
router.get('/category/:name', getProductCategoryByName);

module.exports = router;
