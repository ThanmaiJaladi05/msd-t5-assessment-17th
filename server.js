// Import Express
const express = require('express');
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Dummy data (simulating database)
let products = [
  { id: 1, name: 'Laptop', price: 55000 },
  { id: 2, name: 'Smartphone', price: 25000 },
  { id: 3, name: 'Headphones', price: 3000 },
];

let orders = [];

// ✅ 1. View all products
app.get('/products', (req, res) => {
  res.json(products);
});

// ✅ 2. Create a new order
app.post('/orders', (req, res) => {
  const { customerName, items } = req.body;

  // Validate input
  if (!customerName || !items || items.length === 0) {
    return res.status(400).json({ message: 'Invalid order data' });
  }

  // Create new order object
  const newOrder = {
    id: orders.length + 1,
    customerName,
    items,
    status: 'Pending', // Default status
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
});

// ✅ 3. Get all orders
app.get('/orders', (req, res) => {
  res.json(orders);
});

// ✅ 4. Update order status
app.put('/orders/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = orders.find(o => o.id === parseInt(id));
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  order.status = status;
  res.json(order);
});

// ✅ 5. Track order status by ID
app.get('/orders/:id/status', (req, res) => {
  const { id } = req.params;
  const order = orders.find(o => o.id === parseInt(id));

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  res.json({ id: order.id, status: order.status });
});

// ✅ Default route
app.get('/', (req, res) => {
  res.send('Welcome to the E-Commerce API 🚀');
});

// ✅ Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
