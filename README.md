# Simple Product API 🚀

A lightweight and beginner-friendly RESTful Backend API built with **Node.js** and **Express.js**. This project demonstrates how to handle HTTP methods (GET, POST, PUT, DELETE) and manage a product list using JavaScript.

## Features ✨
- **View Products (GET):** Fetch all products from the mock database.
- **Add Product (POST):** Add a new product with custom details.
- **Update Product (PUT):** Update an existing product fully using its ID.
- **Delete Product (DELETE):** Remove a specific product by its ID.

## Prerequisites 🛠️
Before running this project, ensure you have installed:
- [Node.js](https://nodejs.org) (v14 or higher)
- npm (comes with Node.js)

## Setup & Installation Instructions ⚙️

Follow these steps to run the project locally:

### Step 1: Clone or Create the Folder
```bash
mkdir product-api
cd product-api
```

### Step 2: Initialize Node.js Project
```bash
npm init -y
```
*(Make sure to update `"main": "index.js"` to `"main": "main.js"` inside your `package.json` file)*

### Step 3: Install Dependencies
```bash
npm install express
npm install -D nodemon
```

### Step 4: Configure Scripts
Add the following development script to your `package.json` file:
```json
"scripts": {
  "dev": "nodemon main.js"
}
```

### Step 5: Start the Server
```bash
npm run dev
```
The server will start running on **`http://localhost:3000`**.

---

## API Endpoints & Testing Routes 🛣️


| HTTP Method | Endpoint | Description | Request Body (JSON) |
|---|---|---|---|
| **GET** | `/products` | Get all products | None |
| **POST** | `/products` | Add a new product | `{"name": "iPad", "price": 40000}` |
| **PUT** | `/products/:id` | Update product by ID | `{"name": "New Laptop", "price": 55000}` |
| **DELETE** | `/products/:id` | Delete product by ID | None |

---

## Technologies Used 💻
- **Node.js** - Runtime environment
- **Express.js** - Backend framework
- **Nodemon** - Auto-restart development tool
