const express = require('express');
const reportController = require('../controllers/reportController');
const { authenticateToken } = require('../middlewares/auth');

const router = express.Router();

router.get('/sales', authenticateToken, reportController.getSalesReport);

module.exports = router;
