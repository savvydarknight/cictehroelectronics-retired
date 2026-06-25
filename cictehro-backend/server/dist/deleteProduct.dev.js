"use strict";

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
var mongoose = require('mongoose');

var Product = require('./models/Product');

var deleteProduct = function deleteProduct(productId) {
  var deletedProduct;
  return regeneratorRuntime.async(function deleteProduct$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(Product.findByIdAndDelete(productId));

        case 3:
          deletedProduct = _context.sent;

          if (!deletedProduct) {
            console.log('Product not found.');
          } else {
            console.log('Product deleted:', deletedProduct);
          }

          _context.next = 10;
          break;

        case 7:
          _context.prev = 7;
          _context.t0 = _context["catch"](0);
          console.error('Error deleting product:', _context.t0.message);

        case 10:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 7]]);
}; // Example usage
// deleteProduct('your-product-id-here');