/* // 5. DELETE /products/:product_id
app.delete('/products/:_id', authenticateToken, async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.product_id);
        if (!deletedProduct) return res.status(404).json({ error: 'Product not found.' });
        res.json(deletedProduct);
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete product.' });
    }
}); */

const mongoose = require('mongoose');
const Product = require('./models/Product');

const deleteProduct = async (productId) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(productId);
        if (!deletedProduct) {
            console.log('Product not found.');
        } else {
            console.log('Product deleted:', deletedProduct);
        }
    } catch (err) {
        console.error('Error deleting product:', err.message);
    }
};

// Example usage
// deleteProduct('your-product-id-here');