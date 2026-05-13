const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // serve frontend files

let cart = [];

// GET cart items
app.get("/api/cart", (req, res) => {
    res.json(cart);
});

// ADD item to cart
app.post("/api/cart", (req, res) => {
    const item = req.body;
    cart.push(item);
    res.json({ message: "Item added to cart", cart });
});

// DELETE item from cart
app.delete("/api/cart/:id", (req, res) => {
    const id = parseInt(req.params.id);
    cart.splice(id, 1);
    res.json({ message: "Item removed", cart });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});