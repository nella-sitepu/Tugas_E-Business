// Import module
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json()); // untuk membaca body JSON

const BASE_URL = "https://jsonplaceholder.typicode.com/users";

// CREATE (POST)
app.post("/api/users", async (req, res) => {
  try {
    const response = await axios.post(BASE_URL, req.body);
    res.status(201).json({
      message: "User berhasil dibuat!",
      data: response.data,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE
app.delete("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await axios.delete(`${BASE_URL}/${id}`);
    res.json({ message: `User dengan ID ${id} berhasil dihapus.` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Jalankan server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});