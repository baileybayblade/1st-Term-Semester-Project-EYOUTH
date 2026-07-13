const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

// function to recalculate total cart price
const calculateTotalPrice = (cart) => {
    cart.totalPrice = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
};

// @desc    Get Cart (Populated)
// @route   GET /api/v1/cart
const getCart = asyncHandler(async (req, res, next) => {
    let cart = await Cart.findOne().populate('items.product', 'name price images');
    
    if (!cart) {
        cart = await Cart.create({ items: [], totalPrice: 0 });
    }

    res.status(200).json({
        status: 'success',
        message: 'Cart retrieved successfully',
        data: cart
    });
});

// @desc    Add Item to Cart / Increment Quantity
// @route   POST /api/v1/cart
const addToCart = asyncHandler(async (req, res, next) => {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) return next(new AppError('Product not found', 404));

    // validate stock constraints
    if (!product.inStock || product.stock < quantity) {
        return next(new AppError(`Insufficient stock. Only ${product.stock} items left.`, 400));
    }

    let cart = await Cart.findOne();
    if (!cart) cart = new Cart({ items: [], totalPrice: 0 });

    // check if item already exists in the Cart
    const existingItemIndex = cart.items.findIndex(item => item.product.toString() === productId);

    if (existingItemIndex > -1) {
        // validate stock through/with total combined quantity
        const newTotalQuantity = cart.items[existingItemIndex].quantity + quantity;
        if (product.stock < newTotalQuantity) {
            return next(new AppError(`Cannot add more. Combined total exceeds available stock (${product.stock}).`, 400));
        }
        cart.items[existingItemIndex].quantity = newTotalQuantity;
    } else {
        // add fresh item structure
        cart.items.push({
            product: productId,
            quantity: quantity,
            price: product.price
        });
    }

    calculateTotalPrice(cart);
    await cart.save();

    res.status(200).json({
        status: 'success',
        message: 'Item added to cart successfully',
        data: cart
    });
});

// @desc    Update Item Quantity in Cart
// @route   PATCH /api/v1/cart
const updateCartItem = asyncHandler(async (req, res, next) => {
    const { productId, quantity } = req.body;

    if (quantity < 1) return next(new AppError('Quantity must be at least 1', 400));

    const cart = await Cart.findOne();
    if (!cart) return next(new AppError('Cart not found', 404));

    const itemIndex = cart.items.findIndex(item => item.product.toString() === productId);
    if (itemIndex === -1) return next(new AppError('Item not found in cart', 404));

    const product = await Product.findById(productId);
    if (product.stock < quantity) {
        return next(new AppError(`Cannot update quantity. Requested total exceeds stock (${product.stock}).`, 400));
    }

    cart.items[itemIndex].quantity = quantity;
    calculateTotalPrice(cart);
    await cart.save();

    res.status(200).json({
        status: 'success',
        message: 'Cart updated successfully',
        data: cart
    });
});

// @desc    Remove Single Item from Cart
// @route   DELETE /api/v1/cart/item/:productId
const removeCartItem = asyncHandler(async (req, res, next) => {
    const cart = await Cart.findOne();
    if (!cart) return next(new AppError('Cart not found', 404));

    cart.items = cart.items.filter(item => item.product.toString() !== req.params.productId);
    
    calculateTotalPrice(cart);
    await cart.save();

    res.status(200).json({
        status: 'success',
        message: 'Item removed from cart',
        data: cart
    });
});

// @desc    Clear Entire Cart
// @route   DELETE /api/v1/cart
const clearCart = asyncHandler(async (req, res, next) => {
    const cart = await Cart.findOne();
    if (!cart) return next(new AppError('Cart not found', 404));

    cart.items = [];
    cart.totalPrice = 0;
    await cart.save();

    res.status(200).json({
        status: 'success',
        message: 'Cart cleared completely',
        data: cart
    });
});

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart
};