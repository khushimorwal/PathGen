require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const resourceRoutes = require('./routes/resourceRoutes');
const roadmapRoutes = require('./routes/roadmapRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// These run on every request before it reaches a route
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Pathgen is alive');
});
app.get('/about', (req, res) => {
    res.send('PathGen is an AI-powered learning roadmap generator for beginners');
});
app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/roadmap', roadmapRoutes);

// Runs when no route above matched the URL
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// Runs when a request fails before reaching a controller,
// for example when the request body is not valid JSON.
// Express knows this is an error handler because it has 4 parameters.
app.use((err, req, res, next) => {
    console.error('Request error:', err.message);
    res.status(err.status || 500).json({ message: 'The request could not be processed' });
});

// Connect to the database first, because almost every route needs it
const startServer = async () => {
    const isConnected = await connectDB();

    if (!isConnected) {
        console.error('Server not started because the database is not connected.');
        process.exit(1);
    }

    app.listen(PORT, (err) => {
        if (err) {
            console.error('Could not start the server:', err.message);
            process.exit(1);
        }
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer();
