let cart = [];

async function fetchProducts() {
  let res = await fetch("/api/products");
  let products = await res.json();
  let list = document.getElementById("productList");

  products.forEach(p => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Rs. ${p.price}</p>
      <button onclick="addToCart(${p.id}, '${p.name}', ${p.price})">Add to Cart</button>
    `;
    list.appendChild(card);
  });
}

function addToCart(id, name, price) {
  cart.push({ id, name, price });
  document.getElementById("cartCount").textContent = cart.length;
}

document.getElementById("cartBtn").onclick = () => {
  document.getElementById("cartModal").classList.remove("hidden");
  renderCart();
};

document.getElementById("closeCart").onclick = () => {
  document.getElementById("cartModal").classList.add("hidden");
};

function renderCart() {
  let list = document.getElementById("cartItems");
  list.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    let li = document.createElement("li");
    li.textContent = `${item.name} - Rs. ${item.price}`;
    list.appendChild(li);
  });
  document.getElementById("totalPrice").textContent = "Total: Rs. " + total;
}

document.getElementById("checkoutBtn").onclick = () => {
  document.getElementById("checkoutModal").classList.remove("hidden");
};

document.getElementById("closeCheckout").onclick = () => {
  document.getElementById("checkoutModal").classList.add("hidden");
};

document.getElementById("checkoutForm").onsubmit = async (e) => {
  e.preventDefault();
  let order = {
    name: document.getElementById("name").value,
    address: document.getElementById("address").value,
    phone: document.getElementById("phone").value,
    cart
  };

  let res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });

  let data = await res.json();
  alert(data.message);
  cart = [];
  document.getElementById("cartCount").textContent = "0";
  document.getElementById("checkoutModal").classList.add("hidden");
  document.getElementById("cartModal").classList.add("hidden");
};

fetchProducts();


const fs = require("fs");

app.post("/api/checkout", (req, res) => {
  const order = req.body;

  // Save order to JSON file
  let orders = [];
  if (fs.existsSync("orders.json")) {
    orders = JSON.parse(fs.readFileSync("orders.json"));
  }
  orders.push(order);
  fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));

  res.json({ message: "Order placed successfully!" });
});
