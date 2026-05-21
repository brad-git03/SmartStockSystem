const express = require('express');
const productController = require('../controllers/productController');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

router.use(authenticateToken); // Protect all product routes

router.get('/list', productController.getProducts);
router.post('/', requireAdmin, productController.addProduct);
router.delete('/:id', requireAdmin, productController.deleteProduct);
router.put('/:id/stock', requireAdmin, productController.updateStock);

module.exports = router;
