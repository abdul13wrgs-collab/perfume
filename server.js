const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Mock Products
let products = [
  { id: 1, name: "Oud Al HM", price: 3500, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Rose Noir", price: 2800, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Mystic Amber", price: 3200, image: "https://via.placeholder.com/150" }
];

// Serve products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Handle order checkout
app.post("/api/checkout", (req, res) => {
  const { name, address, phone, cart } = req.body;
  console.log("📦 New Order:", { name, address, phone, cart });
  res.json({ message: "Order placed successfully!" });
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
