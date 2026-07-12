const Category = require('../models/category.model');
const asyncHandler = require('../middleware/asyncHandler');
const AppError = require('../utils/AppError');

// @desc    Create a Category
// @route   POST /api/v1/categories
const createCategory = asyncHandler(async (req, res, next) => {
    const category = await Category.create(req.body);
    res.status(201).json({
        status: 'success',
        message: 'Category created successfully',
        data: category
    });
});

// @desc    Get All Categories
// @route   GET /api/v1/categories
const getCategories = asyncHandler(async (req, res, next) => {
    const categories = await Category.find();
    res.status(200).json({
        status: 'success',
        message: 'Categories retrieved successfully',
        data: categories
    });
});

// @desc    Get Single Category by ID
// @route   GET /api/v1/categories/:id
const getCategoryById = asyncHandler(async (req, res, next) => {
    const category = await Category.findById(req.params.id);
    if (!category) return next(new AppError('Category not found', 404));

    res.status(200).json({
        status: 'success',
        message: 'Category found',
        data: category
    });
});

// @desc    Update Category
// @route   PATCH /api/v1/categories/:id
const updateCategory = asyncHandler(async (req, res, next) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!category) return next(new AppError('Category not found', 404));

    res.status(200).json({
        status: 'success',
        message: 'Category updated successfully',
        data: category
    });
});

// @desc    Delete Category
// @route   DELETE /api/v1/categories/:id
const deleteCategory = asyncHandler(async (req, res, next) => {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return next(new AppError('Category not found', 404));

    res.status(200).json({
        status: 'success',
        message: 'Category deleted successfully',
        data: null
    });
});

// Export them all properly using CommonJS
module.exports = {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};