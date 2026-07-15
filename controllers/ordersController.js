const Order = require('../models/order.model');
const Product = require('../models/product.model');
const Cart = require('../models/cart.model');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

// 1. POST /api/orders
exports.createOrder = asyncHandler(async (req, res, next) => {
    const { shippingAddress } = req.body;

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.country) {
        return next(new AppError('Please provide a complete shipping address (street, city, country)', 400));
    }

    // get current cart
    const cart = await Cart.findOne().populate('items.product');
    
    if (!cart || cart.items.length === 0) {
        return next(new AppError('Your cart is empty. Add items before checking out.', 400));
    }

    const orderItems = [];
    let calculatedTotalPrice = 0;

    // validate database existence, check stock, and calculate price purely on server
    for (const cartItem of cart.items) {
        // fetch fresh copy from DB to ensure stock and prices are accurate
        if (!cartItem.product) {
            return next(new AppError('One of the products in your cart is no longer available in our store catalog.', 404));
        }

        const productId = cartItem.product._id || cartItem.product;
        const dbProduct = await Product.findById(productId);
        
        if (!dbProduct) {
            return next(new AppError(`Product "${cartItem.name || 'Unknown'}" no longer exists in our catalog.`, 404));
        }

        if (dbProduct.stock < cartItem.quantity) {
            return next(new AppError(
                `Insufficient stock for "${dbProduct.name}". Requested: ${cartItem.quantity}, Available: ${dbProduct.stock}`, 
                400
            ));
        }
        
        orderItems.push({
            product: dbProduct._id,
            name: dbProduct.name,
            price: dbProduct.price, // uses server DB price, not client-supplied price
            quantity: cartItem.quantity
        });
        calculatedTotalPrice += dbProduct.price * cartItem.quantity;
    }

    // create order
    // generate a clean, unique order number
    const uniqueOrderNumber = `ORD-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = await Order.create({
        orderNumber: uniqueOrderNumber,
        items: orderItems,
        totalPrice: calculatedTotalPrice,
        shippingAddress
    });

    // decrease product stock
    for (const item of orderItems) {
        await Product.findByIdAndUpdate(item.product, {
            $inc: { stock: -item.quantity }
        });
    }

    // clear the cart
    cart.items = [];
    await cart.save();

    // return the new order
    res.status(201).json({
        status: 'success',
        message: 'Order placed successfully',
        data: newOrder
    });
});

// 2. GET /api/orders
exports.getAllOrders = asyncHandler(async (req, res, next) => {
    const orders = await Order.find();
    res.status(200).json({
        status: 'success',
        message: 'Orders retrieved successfully',
        data: orders
    });
});

// 3. GET /api/orders/:id
exports.getOrder = asyncHandler(async (req, res, next) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        return next(new AppError('No order found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Order retrieved successfully',
        data: order
    });
});

// 4. PATCH /api/orders/:id/status
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
    const { status } = req.body || {}; 

    // return a clean 400 error instead of crashing if status is missing
    if (!status) {
        return next(new AppError('Please provide a status value to update.', 400));
    }

    // 3. Proceed with updating the order
    const order = await Order.findByIdAndUpdate(
        req.params.id, 
        { status }, 
        { new: true, runValidators: true }
    );

    if (!order) {
        return next(new AppError('No order found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Order status updated successfully',
        data: order
    });
});

// DELETE /api/v1/orders/:id (Cancel Order)
exports.cancelOrder = asyncHandler(async (req, res, next) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        return next(new AppError('No order found with that ID', 404));
    }

    if (order.status === 'DELIVERED' || order.status === 'SHIPPED') {
        return next(new AppError('Cannot cancel an order that has already been shipped or delivered.', 400));
    }

    for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
            $inc: { stock: item.quantity }
        });
    }

    order.status = 'cancelled';
    await order.save();

    res.status(200).json({
        status: 'success',
        message: 'Order cancelled successfully and stock returned.',
        data: order
    });
});