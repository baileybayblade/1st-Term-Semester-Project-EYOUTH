const express = require('express');
const { body, validationResult } = require('express-validator');
const {
    createOrder,
    getAllOrders,
    getOrder,
    updateOrderStatus,
    cancelOrder
} = require('../controllers/ordersController');

const AppError = require('../utils/AppError');

const router = express.Router();

const validateOrder = [
    body('shippingAddress.street')
        .notEmpty()
        .withMessage('Street address is required.')
        .trim(),
    body('shippingAddress.city')
        .notEmpty()
        .withMessage('City is required.')
        .trim(),
    body('shippingAddress.country')
        .notEmpty()
        .withMessage('Country is required.')
        .trim(),
    body('paymentMethod')
        .optional()
        .isIn(['CASH', 'CARD'])
        .withMessage('Payment method must be CASH or CARD.'),
        
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errorMsg = errors.array().map(err => err.msg).join(' | ');
            return next(new AppError(errorMsg, 400));
        }
        next();
    }
];

router.route('/')
    .get(getAllOrders)
    .post(validateOrder, createOrder);

router.route('/:id')
    .get(getOrder)
    .delete(cancelOrder);

router.route('/:id/status')
    .patch(updateOrderStatus);

module.exports = router;