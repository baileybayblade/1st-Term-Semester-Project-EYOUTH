const mongoose = require('mongoose');
const dotenv = require('dotenv');

//load environment variables
dotenv.config();
//import data utils
const connectDB = require('./src/config/db');
//import models
const Category = require('./src/models/Category');
const Product = require('./src/models/Product');

const seedDatabase = async () => {
    try {
        //awaite connectDB()
        await connectDB();
        console.log('Database connected for seeding...');

        // Bullet 2: Strict Cleanup order (Orders -> Products -> Categories)
        // Safely clear orders collection directly from the DB instance to avoid missing-model crashes
        await mongoose.connection.db.collection('orders').deleteMany().catch(() => {});
        console.log('Orders cleared.');
        
        await Product.deleteMany();
        console.log('Products cleared.');
        
        await Category.deleteMany();
        console.log('Categories cleared.');

        const createdCategories = await Category.insertMany([
            { name: 'Tech', description: 'Gadgets, hardware, and electronics.', slug: 'tech' },
            { name: 'Clothing', description: 'Apparel and fashion items.', slug: 'clothing' },
            { name: 'Books', description: 'Educational and fictional literature.', slug: 'books' }
        ]);
        console.log('Sample categories seeded.');

        const techId = createdCategories[0]._id;
        const clothingId = createdCategories[1]._id;
        const booksId = createdCategories[2]._id;

        const sampleProducts = [
            {
                name: 'Mechanical Gaming Keyboard',
                description: 'RGB backlit mechanical keyboard with blue switches.',
                price: 89.99,
                stock: 25,
                category: techId
            },
            {
                name: 'Wireless LED Mouse',
                description: 'High-precision vertical mouse designed to reduce wrist strain.',
                price: 45.50,
                stock: 40,
                category: techId
            },
            {
                name: 'Evil Wrist Watch',
                description: 'Evil watch worn on your wrist. Be careful what you wish for.',
                price: 59.99,
                stock: 15,
                category: clothingId
            },
            {
                name: 'Fancy Black Suit',
                description: 'In case you fancy cosplaying a butler...',
                price: 99.99,
                stock: 25,
                category: clothingId
            },
            {
                name: 'The Three Musketeers',
                description: 'A timeless classic written by Alexandre Dumas.',
                price: 29.95,
                stock: 100,
                category: booksId
            },
            {
                name: 'Six of Crows',
                description: 'About six angry kids in evil fictional Russia.',
                price: 30.50,
                stock: 100,
                category: booksId
            }
        ];

        await Product.insertMany(sampleProducts);
        console.log('Sample products seeded successfully.');
        console.log('Data Import Complete!');
        process.exit();
        
    } catch (error) {
        console.error(`Error with data seeding: ${error.message}`);
        process.exit(1); //exit with dat #failureeee
    }
};

seedDatabase();