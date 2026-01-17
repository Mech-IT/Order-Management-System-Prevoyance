const express = require('express');
const router = express.Router();
const {
  adminLogin,
  addProduct,
  updateProductStock,
  getAllProducts,
  getAllOrders,
  updateOrderStatus,
  deleteProduct,
  updateProduct
} = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');
const {
  loginValidation,
  addProductValidation,
  updateStockValidation,
  updateOrderStatusValidation,
  validate
} = require('../utils/validation');

// Public routes
router.post('/login', loginValidation, validate, adminLogin);

// Protected routes (require admin authentication)
router.use(verifyToken, isAdmin);

// Product management
router.post('/products', addProductValidation, validate, addProduct);
router.get('/products', getAllProducts);
router.put('/products/:id', updateProduct);
router.patch('/products/:id/stock', updateStockValidation, validate, updateProductStock);
router.delete('/products/:id', deleteProduct);

// Order management
router.get('/orders', getAllOrders);
router.patch('/orders/:id/status', updateOrderStatusValidation, validate, updateOrderStatus);

module.exports = router;