const Product = require('../models/product.model');
const Category = require('../models/category.model');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

// GET /api/products (w/ dynamic filtering & sorting!)
exports.getProducts = asyncHandler(async (req, res, next) => {
    const queryObj = {};

    // filter by category ID
    if (req.query.category) {
        queryObj.category = req.query.category;
    }

    // filtering by database-level stock field
    if (req.query.inStock) {
        if (req.query.inStock === 'true') {
            queryObj.stock = { $gt: 0 };
        } else if (req.query.inStock === 'false') {
            queryObj.stock = 0;
        }
    }

    // filter by price range (min/max or both)
    if (req.query.minPrice || req.query.maxPrice) {
        queryObj.price = {};
        if (req.query.minPrice) queryObj.price.$gte = Number(req.query.minPrice);
        if (req.query.maxPrice) queryObj.price.$lte = Number(req.query.maxPrice);
    }

    // filter by search term (regex matching name *or* description case-insensitively)
    if (req.query.search) {
        queryObj.$or = [
            { name: { $regex: req.query.search, $options: 'i' } },
            { description: { $regex: req.query.search, $options: 'i' } }
        ];
    }
    let query = Product.find(queryObj);

    if (req.query.sort) {
        const sortBy = req.query.sort.split(',').join(' ');
        query = query.sort(sortBy);
    } else {
        query = query.sort('-createdAt'); // Default sorting
    }
    const products = await query;

    res.status(200).json({
        status: 'success',
        results: products.length,
        data: {
            products
        }
    });
});

// GET /api/products/:id
exports.getProduct = asyncHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id).populate('category', 'name description');

    if (!product) {
        return next(new AppError('No product found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Product retrieved successfully',
        data: product
    });
});

// POST /api/products
exports.createProduct = asyncHandler(async (req, res, next) => {
    const { category } = req.body;
    // check if the category ID actually exists in the DB first
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
        return next(new AppError('Cannot create product: The provided Category ID does not exist', 404));
    }

    const newProduct = await Product.create(req.body);

    res.status(201).json({
        status: 'success',
        message: 'Product created successfully',
        data: newProduct
    });
});

// PATCH /api/products/:id
exports.updateProduct = asyncHandler(async (req, res, next) => {
    // if they are updating the category, validate it exists first too!
    if (req.body.category) {
        const categoryExists = await Category.findById(req.body.category);
        if (!categoryExists) {
            return next(new AppError('Cannot update product: The provided Category ID does not exist', 404));
        }
    }

    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });

    if (!product) {
        return next(new AppError('No product found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Product updated successfully',
        data: product
    });
});

// DELETE /api/products/:id
exports.deleteProduct = asyncHandler(async (req, res, next) => {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
        return next(new AppError('No product found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        message: 'Product deleted successfully',
        data: null
    });
});