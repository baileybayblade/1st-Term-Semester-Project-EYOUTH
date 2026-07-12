// wraps async controller functions to catch rejections and pass them to next()
const asyncHandler = fn => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};

module.exports = asyncHandler;