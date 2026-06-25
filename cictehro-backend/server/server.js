require('dotenv').config(); // Load environment variables from .env file

// Debug logs for environment variables
console.log('MONGODB_URI:', process.env.MONGODB_URI);
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME);

// Check for required environment variables
if (!process.env.MONGODB_URI || !process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.error('Missing required environment variables. Please check your .env file.');
    process.exit(1); // Exit the process if required variables are missing
}

const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const winston = require('winston');

const app = express();
const PORT = process.env.PORT || 3250;

// Middleware
app.use(express.json()); // Parse JSON request bodies
app.use(morgan('dev')); // Log HTTP requests
app.use(helmet()); // Add security headers
app.use(cors()); // Enable CORS for all routes

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per window
    message: 'Too many requests, please try again later.',
});
app.use(limiter);

// Routes
const productRoutes = require('./routes/products'); // Product-related routes
const authRoutes = require('./routes/auth'); // Authentication routes

app.use('/products', productRoutes); // All product routes are under /products
app.use('/auth', authRoutes); // All authentication routes are under /auth
// Root route
app.get('/', (req, res) => {
    res.send('Welcome to the Cictehro Electronics API!');
});

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/productsDB'; // Fallback to hardcoded URI

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB!');
    })
    .catch(err => {
        console.error('Error connecting to MongoDB:', err.message);
    });

// Global error handling middleware
app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    res.status(500).json({ error: 'An internal server error occurred.' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});