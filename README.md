Hello, World!

Here's my github: https://github.com/baileybayblade/1st-Term-Semester-Project-EYOUTH

Lets start off nice and strong. Just a simple and expected name:
## Backend E-Commerce API Semester Term1st
Also known as BEAST... but also known as just "E-Commerce API Project"

## Description:
It's as you expect! A typical online shopping-esque API. You order what you want, you get what's in your cart, delete whatever you don't like, add whatever tickles your fancy, filter - clear - create, you name it!

## Tech Stack:
- Node.js,
- Mongoose,
- MongoDB,
- Express.js,
- Postman,
- Nodemon

## Features:
You can:
#### PRODUCTS API:
- Get all products,
- Get a single product,
- Sort! Especially by price...
- ...and by page + limit,
- Or by category.

#### CATEGORIES API:
- Get all categories,
- Get one category,
- Create a category,
- Update a category,
- Or delete one!

#### CART API:
- Retrieve your cart,
- Add a new product to it,
- Update the item quantity,
- Clear it completely...
- ...or a single item!

#### ORDER API:
- Get your order history,
- Create an order,
- Get an order by ID,
- Update the order status to completed/shipped,
- Cancel or remove an unfullfiled order!

## Prerequisites:
- Node.js v24.15.0
- MongoDB local (Compass)
- npm

## Installation Process:
I'm sure you know how to do this ;D
Just kidding!

1. git clone
2. npm install (all of the following:) express mongoose dotenv express-mongo-sanitize nodemon express-validator
3. Find the .env.example file 
## E-Commerce API Checklist~
[+] Centralized Error Handling & NoSQL Injection Defense
[+] Categories CRUD API
[+] Cart API with Dynamic Stock & Price Calculation
[+] Professional Git Workflow

## API Endpoints Verified~
`GET /api/v1/categories` - Fetch all categories
`GET /api/v1/cart` - View populated shopping cart
`POST /api/v1/cart` - Add/Increment items with stock validation
`PATCH /api/v1/cart` - Update item quantities
`DELETE /api/v1/cart` - Flush cart completely