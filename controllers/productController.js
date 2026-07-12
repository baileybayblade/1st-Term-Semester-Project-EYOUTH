const Product = require('../models/product.model');

// @desc    get all products (with advanced filtering, sorting, pagination)
// @route   GET /api/v1/products
exports.getProducts = async (req, res, next) => {
    try {
        // 1. copy query parameters to isolate filters
        const queryObj = { ...req.query };
        const excludeFields = ['page', 'sort', 'limit', 'fields'];
        excludeFields.forEach(el => delete queryObj[el]);

        // 2. build the initial database query find operation
        let query = Product.find(queryObj);

        // 3. Sorting logic (such as "?sort=-price")
        if (req.query.sort) {
            const sortBy = req.query.sort.split(',').join(' ');
            query = query.sort(sortBy);
        } else {
            query = query.sort('-createdAt'); // default to newest items
        }

        // 4. pagination logic (such as "?page=1&limit=2")
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        const skip = (page - 1) * limit;

        query = query.skip(skip).limit(limit);

        // execute the final database query
        const products = await query;

        res.status(200).json({
            status: 'success',
            results: products.length,
            data: products
        });
    } catch (error) {
        next(error);
    }
};

// @desc    get single product details
// @route   GET /api/v1/products/:id
exports.getProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            const error = new Error('Product not found');
            error.statusCode = 404;
            throw error;
        }

        res.status(200).json({
            status: 'success',
            data: product
        });
    } catch (error) {
        next(error);
    }
};