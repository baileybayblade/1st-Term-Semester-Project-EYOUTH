const express = require('express');
const {
    createOrder,
    getAllOrders,
    getOrder,
    updateOrderStatus
} = require('../controllers/ordersController');

const router = express.Router();

router.route('/')
    .get(getAllOrders)
    .post(createOrder);

router.route('/:id')
    .get(getOrder);

router.route('/:id/status')
    .patch(updateOrderStatus);

module.exports = router;