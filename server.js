// dotenv
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const mongoSanitize = require('express-mongo-sanitize');

const connectDB = require('./src/config/db');
const categoryRoutes = require('./src/routes/categoryRoutes');
const cartRoutes = require('./src/routes/cartRoutes');
const productRoutes = require('./src/routes/productRoutes');
const errorHandler = require('./src/middleware/errorHandler');
const AppError = require('./src/utils/AppError');
const app = express();
const PORT = process.env.PORT || 3000;

// express.json
app.use(express.json());
app.use((req, res, next) => {
    Object.defineProperty(req, 'query', {
        value: { ...req.query },
        writable: true,
        configurable: true
    });
    next();
});

// mongoSanitize
app.use(mongoSanitize());

// routes
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/products', productRoutes);

// 404 Handler (catch unhandled routes)
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(errorHandler);

// connectDB before listen
const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();