require('dotenv').config();
const express = require('express');
const authRoutes = require('./authRoutes');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Server is running successfully!');
});

app.get('/api/info', (req, res) => {
    res.json({
        success: true,
        message: 'Hello from backend',
        name: 'BD Calling',
        role: 'Backend Developer',
        language: 'Node.js',
        framework: 'Express'
    });
});

// Auth Routes
app.use('/api/auth', authRoutes);

// Local only
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

// Vercel
module.exports = app;