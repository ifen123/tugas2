const express = require("express");
const app = express();
app.use(express.json());

// Data kopi (contoh awal)
let coffees = [
  { id: 1, name: "Kopi Arabika", price: 30000, stock: 20 },
  { id: 2, name: "Kopi Robusta", price: 25000, stock: 15 },
];

// Variabel untuk generate ID otomatis
let nextId = 3;

// Root route
app.get("/", (req, res) => {
  res.send("API PENJUALAN KOPI");
});

// 1. GET - Tampilkan semua data kopi
app.get("/api/coffees", (req, res) => {
  res.json({ data: coffees });
});

// 2. GET - Tampilkan kopi berdasarkan ID
app.get("/api/coffees/:id", (req, res) => {
  const coffee = coffees.find((c) => c.id === parseInt(req.params.id));
  if (!coffee) return res.status(404).json({ message: "Kopi tidak ditemukan" });
  res.json({ data: coffee });
});

// 3. POST - Tambah data kopi baru
app.post("/api/coffees", (req, res) => {
  const { name, price, stock } = req.body;
  if (!name || !price || !stock) {
    return res.status(400).json({ message: "Data belum lengkap (name, price, stock)" });
  }

  const newCoffee = {
    id: nextId++,
    name,
    price,
    stock,
  };
  coffees.push(newCoffee);
  res.status(201).json({ message: "Kopi berhasil ditambahkan", data: newCoffee });
});

// 4. PUT - Update data kopi berdasarkan ID
app.put("/api/coffees/:id", (req, res) => {
  const coffee = coffees.find((c) => c.id === parseInt(req.params.id));
  if (!coffee) return res.status(404).json({ message: "Kopi tidak ditemukan" });

  const { name, price, stock } = req.body;
  if (name) coffee.name = name;
  if (price) coffee.price = price;
  if (stock) coffee.stock = stock;

  res.json({ message: "Kopi berhasil diperbarui", data: coffee });
});

// 5. DELETE - Hapus data kopi berdasarkan ID
app.delete("/api/coffees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = coffees.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ message: "Kopi tidak ditemukan" });

  coffees.splice(index, 1);
  res.json({ message: `Kopi dengan id ${id} berhasil dihapus` });
});

// Jalankan server
app.listen(3000, () => {
  console.log("SERVER PENJUALAN KOPI JALAN DI PORT 3000");
});
