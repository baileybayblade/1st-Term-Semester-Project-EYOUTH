const errorHandler = (err, req, res, next) => {
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
            data: null
        });
    }

    // mongoose bad objectId (CastError) 400
    if (err.name === 'CastError') {
        return res.status(400).json({
            status: 'fail',
            message: `Invalid ${err.path}: ${err.value}`,
            data: null
        });
    }

    // mongoose dupe key (error code 11000) 409
    if (err.code === 11000) {
        const value = Object.keys(err.keyValue)[0];
        return res.status(409).json ({
            status: 'fail',
            message: `Conflict: The value for field "${value}" already exists.`,
            data: null
        });
    }

    // mongoose validation error 400
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(el => el.message);
        return res.status(400).json({
            status: 'fail',
            message: `Bad Request. Validation failed: ${errors.join('. ')}`,
            data: null
        });
    }

    // any other error; log it for your terminal, but not for the user!
    console.error('UNEXPECTED ERROR:', err); 

        return res.status(500).json({
            status: 'error',
            message: 'Something went wrong on our end. Please try again later.',
            data: null
        });
    };

module.exports = errorHandler;