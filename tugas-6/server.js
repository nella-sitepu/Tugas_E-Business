require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/Product');

const app = express();
app.use(express.json()); // middleware untuk baca JSON

// Koneksi ke MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Terhubung ke MongoDB Atlas'))
  .catch(err => console.error('❌ Gagal konek MongoDB:', err));

// CREATE (POST)
app.post('/api/products', async (req, res) => {
  try {
    const { name, price, stock } = req.body;
    const newProduct = new Product({ name, price, stock });
    const saved = await newProduct.save();
    res.status(201).json({ message: 'Produk berhasil ditambahkan!', data: saved });
  } catch (error) {
    res.status(400).json({ message: 'Gagal menambah produk', error });
  }
});

// GET ALL (GET)
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Gagal mengambil data produk', error });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));