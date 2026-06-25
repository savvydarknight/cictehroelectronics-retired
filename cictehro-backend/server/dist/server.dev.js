"use strict";

require('dotenv').config(); // Load environment variables from .env file
// Debug logs for environment variables


console.log('MONGODB_URI:', process.env.MONGODB_URI);
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME); // Check for required environment variables

if (!process.env.MONGODB_URI || !process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error('Missing required environment variables. Please check your .env file.');
  process.exit(1); // Exit the process if required variables are missing
}

var express = require('express');

var mongoose = require('mongoose');

var morgan = require('morgan');

var helmet = require('helmet');

var cors = require('cors');

var rateLimit = require('express-rate-limit');

var winston = require('winston');

var app = express();
var PORT = process.env.PORT || 3250; // Middleware

app.use(express.json()); // Parse JSON request bodies

app.use(morgan('dev')); // Log HTTP requests

app.use(helmet()); // Add security headers

app.use(cors()); // Enable CORS for all routes
// Rate limiting

var limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  // 15 minutes
  max: 100,
  // Limit each IP to 100 requests per window
  message: 'Too many requests, please try again later.'
});
app.use(limiter); // Routes

var productRoutes = require('./routes/products'); // Product-related routes


var authRoutes = require('./routes/auth'); // Authentication routes


app.use('/products', productRoutes); // All product routes are under /products

app.use('/auth', authRoutes); // All authentication routes are under /auth
// Root route

app.get('/', function (req, res) {
  res.send('Welcome to the Cictehro Electronics API!');
}); // Connect to MongoDB

var MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/productsDB'; // Fallback to hardcoded URI

mongoose.connect(MONGODB_URI).then(function () {
  console.log('Connected to MongoDB!');
})["catch"](function (err) {
  console.error('Error connecting to MongoDB:', err.message);
}); // Global error handling middleware

app.use(function (err, req, res, next) {
  console.error('Global error handler:', err);
  res.status(500).json({
    error: 'An internal server error occurred.'
  });
}); // Start the server

app.listen(PORT, function () {
  console.log("Server is running at http://localhost:".concat(PORT));
});