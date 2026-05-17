const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Routes

// Get all products
app.get('/api/products', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM products');
    const products = stmt.all();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Create a new order
app.post('/api/orders', (req, res) => {
  const { customer_name, customer_email } = req.body;
  
  if (!customer_name || !customer_email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }

  try {
    const stmt = db.prepare('INSERT INTO orders (customer_name, customer_email) VALUES (?, ?)');
    const info = stmt.run(customer_name, customer_email);
    res.status(201).json({ id: info.lastInsertRowid, message: 'Order created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
