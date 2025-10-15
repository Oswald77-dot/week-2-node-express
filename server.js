// Scenario: Build a mini registration/login API.

require("dotenv").config(); // Load env vars from .env file

const express = require("express");
const app = express();
app.use(express.json());

app.get("/", (req, res) => res.send("Welcome to User API!"));

app.post("/register", (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: "Missing fields" });
    // Simulate DB save
    res.status(201).json({ message: `Registered: ${name} (${email})` });
});

app.get("/user/:id", (req, res) => {
    res.json({ id: req.params.id, name: "Sample User" });
});

// Dynamic port: Falls back to 3000 if PORT env var not set
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API live on port ${PORT}`));