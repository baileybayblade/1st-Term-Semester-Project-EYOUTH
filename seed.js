require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/category.model');
const Product = require('./models/product.model');

const clearOrders = async () => {
    if (mongoose.connection.collections['orders']) {
        await mongoose.connection.db.collection('orders').deleteMany({});
    }
};

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding...');

        console.log('Clearing old database records...');
        await clearOrders(); 
        await Product.deleteMany({});
        await Category.deleteMany({});
        console.log('Database cleared successfully.');

        const categories = await Category.insertMany([
            { name: 'Electronics', description: 'Gadgets and devices', slug: 'electronics' },
            { name: 'Books', description: 'Fiction and educational literature', slug: 'books' },
            { name: 'Apparel', description: 'Clothing and accessories', slug: 'apparel' }
        ]);

        const productsData = [
            {
                name: 'Gaming Keyboard',
                description: "RGB keys and rainbow lighting. Don't all gamers buy this?",
                price: 799,
                stock: 15,
                category: categories[0]._id, // electronics
                images: ['keyboard1.jpg', 'keyboard2.jpg'],
                inStock: true
            },
            {
                name: 'Wireless Headphones',
                description: 'Noise-canceling over-ear headphones',
                price: 199,
                stock: 30,
                category: categories[0]._id, // electronics
                images: ['headphones.jpg'],
                inStock: true
            },
            {
                name: 'The Three Musketeers',
                description: 'A timeless classic written by Alexandre Dumas',
                price: 45,
                stock: 100,
                category: categories[1]._id, // books
                images: ['book_musketeer.jpg'],
                inStock: true
            },
            {
                name: 'Count of Monte Cristo',
                description: 'Yes, I like glazing Alexandre Dumas',
                price: 15,
                stock: 0,
                category: categories[1]._id, // books
                images: ['book_cristo.jpg'],
                inStock: false
            },
            {
                name: 'Fancy Black Suit',
                description: 'In case you FANCY cosplaying a butler... Get it?',
                price: 85,
                stock: 25,
                category: categories[2]._id, // apparel
                images: ['suit.jpg'],
                inStock: true
            },
            {
                name: 'Running Shoes',
                description: 'Lightweight breathable athletic sneakers',
                price: 120,
                stock: 40,
                category: categories[2]._id, // apparel
                images: ['shoes.jpg'],
                inStock: true
            }
        ];

        const insertedProducts = await Product.insertMany(productsData);

        console.log(`SUCCESS: Successfully seeded ${categories.length} Categories and ${insertedProducts.length} Products!`);

    } catch (error) {
        console.error('Error during database seeding:', error);
    } finally {
        await mongoose.disconnect();
        console.log('MongoDB connection cleanly closed.');
    }
}

seedDatabase();