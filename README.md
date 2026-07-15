Hello, World!

Here's the link to the project in github: https://github.com/baileybayblade/enjy-eslam-ecommerce-backend-project-eyouth

Lets start off nice and strong. Just a simple and expected name:
### Backend E-Commerce API Semester Term1st
Also known as BEAST... but also known as just "E-Commerce API Project"

## Description:
A professional online shopping-esque API that can be used in industries. You order what you want, you get what's in your cart, delete whatever you don't like, add whatever tickles your fancy, filter - clear - create, you name it!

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
3. Find the .env.example file. Rename it to .env or create a new .env file with the first three lines - feel free to add the rest of the example lines as well!
4. npm run seed
5. npm run dev

## Required .env Variables:
| Variable | Description | Example Value |
| :--- | :--- | :--- |
| PORT | The variable telling you what port it runs on. Make sure the number is clear else everything will break! | 5000 |
| NODE_ENV | This defines the environment where our application is running. Greatly helps in debugging! And... as expected: don't change it. | development |
| MONGO_URI | This is the MongoDB connection string. Messing it up will break the database. This is very important for all the data! | mongodb://127.0.0.1:27017/ecommerce_db |

## API Endpoints:
Don't forget to enable the environment provided: "E-Commerce API Dev"
Base URL: http://localhost:5000/api/v1

#### CATEGORIES:
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `{{baseUrl}}/categories` | Fetch all categories |
| GET | `{{baseUrl}}/categories/{{categoryId}}` | Fetch one category |
| POST | `{{baseUrl}}/categories` | Create a category |
| PUT | `{{baseUrl}}/categories/{{categoryId}}` | Update a category |
| DELETE | `{{baseUrl}}/categories/{{categoryId}}` | Delete a category |

#### PRODUCTS:
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `{{baseUrl}}/products` | Fetch all products |
| GET | `{{baseUrl}}/products/{{productId}}` | Fetch one product |
| GET | `{{baseUrl}}/products?sort=-price` | Test sorting query filter |
| GET | `{{baseUrl}}/products?page=1&limit=2` | Test pagination query filter |
| GET | `{{baseUrl}}/products?category={{categoryId}}` | Filter products by category |

#### CART:
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `{{baseUrl}}/cart` | Retrieve active cart |
| POST | `{{baseUrl}}/cart` | Add new product to cart |
| PATCH | `{{baseUrl}}/cart` | Update item quantity in body |
| DELETE | `{{baseUrl}}/cart` | Clear cart completely |
| DELETE | `{{baseUrl}}/cart/item/{{productId}}` | Clear one item from cart |

#### ORDER:
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `{{baseUrl}}/orders` | Fetch all orders |
| POST | `{{baseUrl}}/orders` | Create order |
| GET | `{{baseUrl}}/orders/{{orderId}}` | Get order by ID |
| PATCH | `{{baseUrl}}/orders/{{orderId}}/status` | Update order status to completed/shipped |
| DELETE | `{{baseUrl}}/orders/{{orderId}}` | Cancel/remove an order |

## Project Structure
```text
semester-project/
├─ config/
│  ├─ db.js
├─ controllers/
│  ├─ cartController.js/
│  ├─ categoryController.js/
│  ├─ ordersController.js/
│  ├─ productController.js/
├─ db/
├─ middleware/
│  ├─ errorHandler.js/
├─ models/
│  ├─ cart.model.js/
│  ├─ category.model.js/
│  ├─ order.model.js/
│  ├─ product.model.js/
├─ postman file/
│  ├─ Semester Project API.postman_collection.json/
├─ routes/
│  ├─ cart.js/
│  ├─ category.js/
│  ├─ orders.js/
│  ├─ products.js/
├─ utils/
│  ├─ AppError.js/
│  ├─ asyncHandler.js/
├─ .env.example
├─ .gitignore
├─ app.js
├─ package-lock.json
├─ package.json
├─ README.md
├─ seed.js
```
