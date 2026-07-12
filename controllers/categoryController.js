const Category = require('../models/category.model');
const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');

// GET /api/categories
exports.getCategories = asyncHandler(async (req, res, next) => {
    const categories = await Category.find();
    res.status(200).json({
        status: 'success',
        message: 'Categories retrieved successfully',
        data: categories
    });
});

// GET /api/categories/:id
exports.getCategory = asyncHandler(async (req, res, next) => {
    const category = await Category.findById(req.params.id);
    if (!category) {
        return next(new AppError('No category found with that ID', 404));
    }
    res.status(200).json({
        status: 'success',
        message: 'Category retrieved successfully',
        data: category
    });
});

// POST /api/categories
exports.createCategory = asyncHandler(async (req, res, next) => {
    const newCategory = await Category.create(req.body);
    res.status(201).json({
        status: 'success',
        message: 'Category created successfully',
        data: newCategory
    });
});

// PATCH /api/categories/:id
exports.updateCategory = asyncHandler(async (req, res, next) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!category) {
        return next(new AppError('No category found with that ID', 404));
    }
    res.status(200).json({
        status: 'success',
        message: 'Category updated successfully',
        data: category
    });
});

// DELETE /api/categories/:id
exports.deleteCategory = asyncHandler(async (req, res, next) => {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
        return next(new AppError('No category found with that ID', 404));
    }
    res.status(200).json({
        status: 'success',
        message: 'Category deleted successfully',
        data: null
    });
});