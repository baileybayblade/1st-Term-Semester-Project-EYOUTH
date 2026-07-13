const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true
        },
        description: {
            type: String,
            required: [true, 'Product description is required'],
            trim: true
        },
        price: {
            type: Number,
            required: [true, 'Product price is required'],
            min: [0, 'Price cannot be negative']
        },
        stock: {
            type: Number,
            required: [true, 'Product stock quantity is required'],
            min: [0, 'Stock cannot be negative'],
            default: 0
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            required: [true, 'Product must belong to a category']
        },
        images: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true,
        toJSON: {visuals: true},
        toObject: {visuals: true}
    }
);

productSchema.virtual('inStock').get(function() {
    return this.stock > 0;
});

module.exports = mongoose.model('Product', productSchema);