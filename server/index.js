const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB().then(async () => {
  const Product = require('./models/Product');
  const productsData = require('./data/products');
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(productsData);
      console.log('Database seeded with dummy products');
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
});

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));

// Default Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Port configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
