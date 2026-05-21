const express = require('express');
const saleController = require('../controllers/saleController');
const { authenticateToken } = require('../middlewares/auth');

const router = express.Router();

router.post('/', authenticateToken, saleController.processSale);

module.exports = router;
