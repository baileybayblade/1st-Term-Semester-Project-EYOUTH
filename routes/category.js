const express = require('express');
const { body, validationResult } = require('express-validator');
const { createCategory, getAllCategories }
const {
    getCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory
} = require('../controllers/categoryController');
const AppError = require('../utils/AppError');
const router = express.Router();

const validateCategory = [
    body('name')
        .notEmpty()
        .withMessage('Category name is required.')
        .trim()
        .isLength({ min: 3 })
        .withMessage('Category name must be at least 3 characters long.'),
    body('description')
        .optional()
        .trim(),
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
    .get(getAllCategories)
    .post(validateCategory, createCategory);

router.route('/')
    .get(getCategories)
    .post(createCategory); 

router.route('/:id')
    .get(getCategory)
    .patch(updateCategory)
    .delete(deleteCategory);

module.exports = router;