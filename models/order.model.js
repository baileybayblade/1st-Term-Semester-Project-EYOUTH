const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: [true, 'Product reference is required']
    },
    name: {
        type: String,
        required: [true, 'Product name snapshot is required']
    },
    price: {
        type: Number,
        required: [true, 'Product price snapshot is required'],
        min: [0, 'Price cannot be negative']
    },
    quantity: {
        type: Number,
        required: [true, 'Quantity is required'],
        min: [1, 'Quantity must be at least 1']
    }
}, { _id: false });

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            unique: true,
            required: true
        },
        items: [orderItemSchema],
        totalPrice: {
            type: Number,
            required: [true, 'Total price is required'],
            min: [0, 'Total price cannot be negative']
        },
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
            default: 'pending'
        },
        shippingAddress: {
            street: { type: String, required: [true, 'Street is required'] },
            city: { type: String, required: [true, 'City is required'] },
            country: { type: String, required: [true, 'Country is required'] }
        }
    },
    {
        timestamps: true
    }
);

// auto-generate a unique order number if it doesn't exist yet
orderSchema.pre('validate', function (next) {
    if (!this.orderNumber) {
        this.orderNumber = 'ORD-' + Date.now() + '-' + Math.floor(1000 + Math.random() * 9000);
    }
    next();
});

module.exports = mongoose.model('Order', orderSchema);