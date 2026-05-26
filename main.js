const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON data sent by the client
app.use(express.json());

// Mock Database (Temporary Array to store products)
let products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 15000 }
];

// 1. GET Method - View all products
app.get('/products', (req, res) => {
    res.json({
        message: "Products fetched successfully",
        data: products
    });
});

// 2. POST Method - Add a new product
app.post('/products', (req, res) => {
    const { name, price } = req.body;
    
    const newProduct = {
        id: products.length + 1,
        name: name,
        price: price
    };
    
    products.push(newProduct);
    
    res.status(201).json({
        message: "Product added successfully",
        data: newProduct
    });
});

// 3. PUT Method - Update an entire product by ID
app.put('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const { name, price } = req.body;
    
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex !== -1) {
        products[productIndex] = { id: productId, name, price };
        res.json({
            message: "Product updated successfully",
            data: products[productIndex]
        });
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

// 4. DELETE Method - Delete a product by ID
app.delete('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex !== -1) {
        const deletedProduct = products.splice(productIndex, 1);
        res.json({
            message: "Product deleted successfully",
            data: deletedProduct[0]
        });
    } else {
        res.status(404).json({ message: "Product not found" });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running successfully on http://localhost:${PORT}`);
});
