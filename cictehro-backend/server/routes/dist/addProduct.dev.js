"use strict";

var express = require('express');

var router = express.Router();

var Product = require('../models/Product');

var upload = require('../middlewares/uploadMiddleware'); // Multer middleware


var cloudinary = require('../config/cloudinaryConfig'); // Cloudinary configuration
// POST /add-product


router.post('/', upload.single('image'), function _callee(req, res) {
  var _req$body, product_name, price, description, color, manufacturer, stock, size, model, release_date, specifications, imageUrl, result, newProduct;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          console.log('Request body:', req.body); // Log the request body

          console.log('Uploaded file:', req.file); // Log the uploaded file

          _req$body = req.body, product_name = _req$body.product_name, price = _req$body.price, description = _req$body.description, color = _req$body.color, manufacturer = _req$body.manufacturer, stock = _req$body.stock, size = _req$body.size, model = _req$body.model, release_date = _req$body.release_date, specifications = _req$body.specifications; // Upload image to Cloudinary

          imageUrl = null;

          if (!req.file) {
            _context.next = 12;
            break;
          }

          console.log('Uploading image to Cloudinary...');
          _context.next = 9;
          return regeneratorRuntime.awrap(cloudinary.uploader.upload(req.file.path));

        case 9:
          result = _context.sent;
          imageUrl = result.secure_url;
          console.log('Image uploaded to Cloudinary:', imageUrl);

        case 12:
          // Create a new product
          newProduct = new Product({
            product_name: product_name,
            price: price,
            description: description,
            color: color,
            image: imageUrl,
            // Save the Cloudinary image URL
            manufacturer: manufacturer,
            stock: stock,
            size: size,
            model: model,
            release_date: release_date,
            specifications: specifications
          });
          console.log('Saving product to database...');
          _context.next = 16;
          return regeneratorRuntime.awrap(newProduct.save());

        case 16:
          console.log('Product saved:', newProduct);
          res.status(201).json(newProduct);
          _context.next = 24;
          break;

        case 20:
          _context.prev = 20;
          _context.t0 = _context["catch"](0);
          console.error('Error adding product:', _context.t0);
          res.status(500).json({
            error: 'Failed to add product.',
            details: _context.t0.message
          });

        case 24:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 20]]);
});
module.exports = router;