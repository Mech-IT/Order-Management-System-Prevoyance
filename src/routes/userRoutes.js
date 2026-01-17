const express = require('express');
const router = express.Router();
const {
  userRegister,
  userLogin,
  getProducts,
  getProductById,
  placeOrder,
  getUserOrders,
  getOrderById,
  cancelOrder
} = require('../controllers/userController');
const { verifyToken, isUser } = require('../middlewares/authMiddleware');
const {
  userRegistrationValidation,
  loginValidation,
  placeOrderValidation,
  validate
} = require('../utils/validation');

// Public routes
router.post('/register', userRegistrationValidation, validate, userRegister);
router.post('/login', loginValidation, validate, userLogin);

// Protected routes (require user authentication)
router.use(verifyToken, isUser);

// Product browsing
router.get('/products', getProducts);
router.get('/products/:id', getProductById);

// Order management
router.post('/orders', placeOrderValidation, validate, placeOrder);
router.get('/orders', getUserOrders);
router.get('/orders/:id', getOrderById);
router.patch('/orders/:id/cancel', cancelOrder);

module.exports = router;