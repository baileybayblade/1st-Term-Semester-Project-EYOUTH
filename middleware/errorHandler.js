const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // mongoose bad objectId (CastError) 400
    if (err.name === 'CastError') {
        error = {
            statusCode: 400,
            status: 'fail',
            message: `Invalid ${err.path}: ${err.value}`
        };
    }

    // mongoose dupe key (error code 11000) 409
    if (err.code === 11000) {
        const value = Object.keys(err.keyValue)[0];
        error = {
            statusCode: 409,
            status: 'fail',
            message: `Duplicate field value: "${value}". Please use another value!`
        };
    }

    // mongoose validation error 400
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(el => el.message);
        error = {
            statusCode: 400,
            status: 'fail',
            message: `Invalid input data. ${errors.join('. ')}`
        };
    }

    // fallback values for "AppError" or unexpected server errors
    const statusCode = error.statusCode || 500;
    const status = error.status || 'error';
    const message = error.message || 'Internal Server Error';

    res.status(statusCode).json({
        status: status,
        message: message,
        data: null
    });
};

module.exports = errorHandler;