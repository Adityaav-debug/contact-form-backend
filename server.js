const express = require('express');
const path = require('path');

console.log("🔥 Starting server...");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));

// Home route
app.get('/', (req, res) => {
    console.log("📄 Home route hit");
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Form route
app.post('/contact-submit', (req, res) => {
    console.log("✅ Form route hit");

    const { name, email, message } = req.body;

    console.log("📩 Data received:", { name, email, message });

    if (!name || !email || !message) {
        return res.status(400).send("All fields required");
    }

    res.send("Form submitted successfully!");
});

// KEEP SERVER ALIVE
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    setInterval(() => {
    console.log("⏳ Server still alive...");
}, 5000);
});