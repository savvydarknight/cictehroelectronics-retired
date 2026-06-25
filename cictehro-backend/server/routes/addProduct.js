const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const upload = require('../middlewares/uploadMiddleware'); // Multer middleware
const cloudinary = require('../config/cloudinaryConfig'); // Cloudinary configuration

// POST /add-product
router.post('/', upload.single('image'), async (req, res) => {
    try {
        console.log('Request body:', req.body); // Log the request body
        console.log('Uploaded file:', req.file); // Log the uploaded file

        const { product_name, price, description, color, manufacturer, stock, size, model, release_date, specifications } = req.body;

        // Upload image to Cloudinary
        let imageUrl = null;
        if (req.file) {
            console.log('Uploading image to Cloudinary...');
            const result = await cloudinary.uploader.upload(req.file.path);
            imageUrl = result.secure_url;
            console.log('Image uploaded to Cloudinary:', imageUrl);
        }

        // Create a new product
        const newProduct = new Product({
            product_name,
            price,
            description,
            color,
            image: imageUrl, // Save the Cloudinary image URL
            manufacturer,
            stock,
            size,
            model,
            release_date,
            specifications,
        });

        console.log('Saving product to database...');
        await newProduct.save();
        console.log('Product saved:', newProduct);

        res.status(201).json(newProduct);
    } catch (err) {
        console.error('Error adding product:', err);
        res.status(500).json({ error: 'Failed to add product.', details: err.message });
    }
});

module.exports = router;