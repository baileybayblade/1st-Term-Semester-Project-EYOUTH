const express = require('express');
const {
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart
} = require('../controllers/cartController');

const router = express.Router();

router.route('/')
    .get(getCart)
    .post(addToCart)
    .patch(updateCartItem)
    .delete(clearCart);

router.route('/item/:productId')
    .delete(removeCartItem);

module.exports = router;