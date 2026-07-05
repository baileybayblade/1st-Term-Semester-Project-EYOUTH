
// wraps async controller functions to catch rejections and pass them to next()
module.exports = fn => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};