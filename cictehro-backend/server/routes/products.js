const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { authenticateToken } = require('../middlewares/auth');
const { productValidationSchema } = require('../validations/productValidation');
const upload = require('../middlewares/uploadMiddleware'); // Multer middleware
const cloudinary = require('../config/cloudinaryConfig'); // Cloudinary configuration

// GET /products - Fetch all products with pagination and sorting
router.get('/', async (req, res) => {
    try {
        const { page = 1, limit = 10, sort_by = 'product_name', order = 'asc' } = req.query;
        const finalLimit = Math.min(parseInt(limit), 100);

        const sortOrder = order === 'desc' ? -1 : 1;

        const products = await Product.find()
            .sort({ [sort_by]: sortOrder })
            .skip((page - 1) * finalLimit)
            .limit(finalLimit);

        res.json(products);
    } catch (err) {
        console.error('Error in GET /products:', err.message);
        res.status(500).json({ error: 'Failed to fetch products.', details: err.message });
    }
});

// GET /products/:id - Fetch a single product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found.' });
        res.json(product);
    } catch (err) {
        console.error('Error in GET /products/:id:', err.message);
        res.status(500).json({ error: 'Failed to fetch product.', details: err.message });
    }
});

// POST /products - Add a new product with image upload
router.post('/', upload.single('image'), async (req, res) => {
    try {
        // Validate the request body
        const { error } = productValidationSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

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

// PUT /products/:id - Update a product by ID
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { error } = productValidationSchema.validate(req.body);
        if (error) return res.status(400).json({ error: error.details[0].message });

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ error: 'Product not found.' });
        }

        res.json(updatedProduct);
    } catch (err) {
        console.error('Error in PUT /products/:id:', err.message);
        res.status(500).json({ error: 'Failed to update product.' });
    }
});

// DELETE /products/:id - Delete a product by ID
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) return res.status(404).json({ error: 'Product not found.' });
        res.json(deletedProduct);
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete product.' });
    }
});

module.exports = router;