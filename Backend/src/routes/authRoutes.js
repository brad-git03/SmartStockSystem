const express = require('express');
const authController = require('../controllers/authController');
const { authenticateToken, requireAdmin } = require('../middlewares/auth');

const router = express.Router();

router.post('/login', authController.login);
router.post('/register', authenticateToken, requireAdmin, authController.registerUser);
router.get('/users', authenticateToken, requireAdmin, authController.getUsers);
router.delete('/users/:id', authenticateToken, requireAdmin, authController.deleteUser);

module.exports = router;
