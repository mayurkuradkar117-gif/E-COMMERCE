const mongoose = require('mongoose');
const dotenv = require('dotenv');
const axios = require('axios');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

const categories = [
  { name: 'electronics', query: 'electronics gadgets' },
  { name: 'clothing', query: 'modern clothing' },
  { name: 'shoes', query: 'fashion shoes sneakers' },
  { name: 'accessories', query: 'fashion accessories' },
];

const products = [
  // Electronics
  { name: 'iPhone 15 Pro', price: 999, description: 'The latest iPhone with Titanium build and A17 Pro chip.', category: 'electronics', stock: 10 },
  { name: 'Samsung S24 Ultra', price: 1199, description: 'Samsung flagship with AI features and 200MP camera.', category: 'electronics', stock: 5 },
  { name: 'MacBook Air M3', price: 1099, description: 'Supercharged by M3, thin and light laptop.', category: 'electronics', stock: 8 },
  // Clothing
  { name: 'Classic White Tee', price: 25, description: 'Premium cotton classic white t-shirt.', category: 'clothing', stock: 50 },
  { name: 'Slim Fit Denim', price: 65, description: 'Stylish slim fit blue jeans for everyday wear.', category: 'clothing', stock: 30 },
  { name: 'Oversized Hoodie', price: 45, description: 'Comfortable oversized hoodie in grey.', category: 'clothing', stock: 20 },
  // Shoes
  { name: 'Air Max 270', price: 150, description: 'Iconic Air Max cushioning with modern design.', category: 'shoes', stock: 15 },
  { name: 'Classic Leather Sneakers', price: 85, description: 'Timeless leather sneakers in white.', category: 'shoes', stock: 25 },
  { name: 'Hiking Boots', price: 120, description: 'Durable boots for outdoor adventures.', category: 'shoes', stock: 10 },
  // Accessories
  { name: 'Leather Wallet', price: 40, description: 'Genuine leather slim bifold wallet.', category: 'accessories', stock: 40 },
  { name: 'Sunglasses', price: 120, description: 'Polarized stylish sunglasses.', category: 'accessories', stock: 15 },
  { name: 'Minimalist Watch', price: 180, description: 'Elegant minimalist analog watch.', category: 'accessories', stock: 12 },
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();

    console.log('Fetching images from Unsplash...');

    for (let product of products) {
      try {
        const query = categories.find(c => c.name === product.category).query;
        let imageUrl = 'https://via.placeholder.com/600x400';

        if (process.env.UNSPLASH_ACCESS_KEY && process.env.UNSPLASH_ACCESS_KEY !== 'your_unsplash_access_key') {
          const response = await axios.get(`https://api.unsplash.com/photos/random`, {
            params: {
              query,
              client_id: process.env.UNSPLASH_ACCESS_KEY,
            },
          });
          imageUrl = response.data.urls.regular;
        } else {
            // Fallback to placeholder or generic unsplash source if no key works/provided
            imageUrl = `https://source.unsplash.com/featured/?${product.category.replace(' ', ',')}`;
        }

        product.image = imageUrl;
      } catch (err) {
        console.warn(`Could not fetch image for ${product.name}, using fallback.`);
        product.image = `https://source.unsplash.com/featured/?${product.category}`;
      }
    }

    await Product.insertMany(products);
    console.log('Database Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedProducts();
