const express = require('express');
const cors = require('cors');
const db = require('./db');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const studentRoutes = require('./routes/studentRoutes');
app.use('/api/students',studentRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Student Management API is Running!');
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});