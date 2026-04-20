const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Serve the main login page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// --- NEW: Explicitly serve the dashboard files ---
app.get('/dealer-dashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'dealer-dashboard.html'));
});

app.get('/supplier-dashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'supplier-dashboard.html'));
});

app.get('/admin-dashboard.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin-dashboard.html'));
});
// -------------------------------------------------

// Mock Database (From SRS: Dealer, Supplier, Admin)
const usersDB = {
    dealer: [{ username: 'dealer', password: 'password123' }],
    supplier: [{ username: 'supplier', password: 'password123' }],
    admin: [{ username: 'admin', password: 'password123' }]
};

// Login Route
app.post('/api/login', (req, res) => {
    const { role, username, password } = req.body;

    if (!role || !username || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const usersInRole = usersDB[role];
    if (usersInRole) {
        const validUser = usersInRole.find(u => u.username === username && u.password === password);
        
        if (validUser) {
            return res.status(200).json({ success: true, message: "Login successful", role: role });
        }
    }

    return res.status(401).json({ success: false, message: "Invalid username or password" });
});

// Start Server
app.listen(PORT, () => {
    console.log(`WAMS System running! Open your browser to http://localhost:${PORT}`);
});