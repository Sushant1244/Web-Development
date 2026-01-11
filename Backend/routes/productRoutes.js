const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Public
router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

// Admin / protected (for now no auth middleware)
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;