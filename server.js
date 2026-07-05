// dotenv
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const mongoSanitize = require('express-mongo-sanitize');

const connectDB = require('./src/config/db');
const categoryRoutes = require('./src/routes/categoryRoutes');
const cartRoutes = require('./src/routes/cartRoutes');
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

// mongoSanitize (threw an error for me in postman without doing "allowdots" and "replacewith")
app.use(mongoSanitize());

// routes
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/cart', cartRoutes);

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