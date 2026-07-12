// central global error handler middleware
module.exports = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    // handle Mongoose duplicate key errors
    if (err.code === 11000) {
        err.statusCode = 400;
        err.status = 'fail';
        err.message = 'Duplicate field value entered.';
    }

    // handle Mongoose validation errors
    if (err.name === 'ValidationError') {
        err.statusCode = 400;
        err.status = 'fail';
        err.message = Object.values(err.errors).map(el => el.message).join(', ');
    }

    res.status(err.statusCode).json({
        status: err.status,
        message: err.message || 'Internal Server Error',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};