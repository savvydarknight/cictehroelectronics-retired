"use strict";

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

var express = require('express');

var router = express.Router();

var Product = require('../models/Product');

var _require = require('../middlewares/auth'),
    authenticateToken = _require.authenticateToken;

var _require2 = require('../validations/productValidation'),
    productValidationSchema = _require2.productValidationSchema;

var upload = require('../middlewares/uploadMiddleware'); // Multer middleware


var cloudinary = require('../config/cloudinaryConfig'); // Cloudinary configuration
// GET /products - Fetch all products with pagination and sorting


router.get('/', function _callee(req, res) {
  var _req$query, _req$query$page, page, _req$query$limit, limit, _req$query$sort_by, sort_by, _req$query$order, order, finalLimit, sortOrder, products;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _req$query = req.query, _req$query$page = _req$query.page, page = _req$query$page === void 0 ? 1 : _req$query$page, _req$query$limit = _req$query.limit, limit = _req$query$limit === void 0 ? 10 : _req$query$limit, _req$query$sort_by = _req$query.sort_by, sort_by = _req$query$sort_by === void 0 ? 'product_name' : _req$query$sort_by, _req$query$order = _req$query.order, order = _req$query$order === void 0 ? 'asc' : _req$query$order;
          finalLimit = Math.min(parseInt(limit), 100);
          sortOrder = order === 'desc' ? -1 : 1;
          _context.next = 6;
          return regeneratorRuntime.awrap(Product.find().sort(_defineProperty({}, sort_by, sortOrder)).skip((page - 1) * finalLimit).limit(finalLimit));

        case 6:
          products = _context.sent;
          res.json(products);
          _context.next = 14;
          break;

        case 10:
          _context.prev = 10;
          _context.t0 = _context["catch"](0);
          console.error('Error in GET /products:', _context.t0.message);
          res.status(500).json({
            error: 'Failed to fetch products.',
            details: _context.t0.message
          });

        case 14:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 10]]);
}); // GET /products/:id - Fetch a single product by ID

router.get('/:id', function _callee2(req, res) {
  var product;
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.prev = 0;
          _context2.next = 3;
          return regeneratorRuntime.awrap(Product.findById(req.params.id));

        case 3:
          product = _context2.sent;

          if (product) {
            _context2.next = 6;
            break;
          }

          return _context2.abrupt("return", res.status(404).json({
            error: 'Product not found.'
          }));

        case 6:
          res.json(product);
          _context2.next = 13;
          break;

        case 9:
          _context2.prev = 9;
          _context2.t0 = _context2["catch"](0);
          console.error('Error in GET /products/:id:', _context2.t0.message);
          res.status(500).json({
            error: 'Failed to fetch product.',
            details: _context2.t0.message
          });

        case 13:
        case "end":
          return _context2.stop();
      }
    }
  }, null, null, [[0, 9]]);
}); // POST /products - Add a new product with image upload

router.post('/', upload.single('image'), function _callee3(req, res) {
  var _productValidationSch, error, _req$body, product_name, price, description, color, manufacturer, stock, size, model, release_date, specifications, imageUrl, result, newProduct;

  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          _context3.prev = 0;
          // Validate the request body
          _productValidationSch = productValidationSchema.validate(req.body), error = _productValidationSch.error;

          if (!error) {
            _context3.next = 4;
            break;
          }

          return _context3.abrupt("return", res.status(400).json({
            error: error.details[0].message
          }));

        case 4:
          _req$body = req.body, product_name = _req$body.product_name, price = _req$body.price, description = _req$body.description, color = _req$body.color, manufacturer = _req$body.manufacturer, stock = _req$body.stock, size = _req$body.size, model = _req$body.model, release_date = _req$body.release_date, specifications = _req$body.specifications; // Upload image to Cloudinary

          imageUrl = null;

          if (!req.file) {
            _context3.next = 13;
            break;
          }

          console.log('Uploading image to Cloudinary...');
          _context3.next = 10;
          return regeneratorRuntime.awrap(cloudinary.uploader.upload(req.file.path));

        case 10:
          result = _context3.sent;
          imageUrl = result.secure_url;
          console.log('Image uploaded to Cloudinary:', imageUrl);

        case 13:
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
          _context3.next = 17;
          return regeneratorRuntime.awrap(newProduct.save());

        case 17:
          console.log('Product saved:', newProduct);
          res.status(201).json(newProduct);
          _context3.next = 25;
          break;

        case 21:
          _context3.prev = 21;
          _context3.t0 = _context3["catch"](0);
          console.error('Error adding product:', _context3.t0);
          res.status(500).json({
            error: 'Failed to add product.',
            details: _context3.t0.message
          });

        case 25:
        case "end":
          return _context3.stop();
      }
    }
  }, null, null, [[0, 21]]);
}); // PUT /products/:id - Update a product by ID

router.put('/:id', authenticateToken, function _callee4(req, res) {
  var _productValidationSch2, error, updatedProduct;

  return regeneratorRuntime.async(function _callee4$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.prev = 0;
          _productValidationSch2 = productValidationSchema.validate(req.body), error = _productValidationSch2.error;

          if (!error) {
            _context4.next = 4;
            break;
          }

          return _context4.abrupt("return", res.status(400).json({
            error: error.details[0].message
          }));

        case 4:
          _context4.next = 6;
          return regeneratorRuntime.awrap(Product.findByIdAndUpdate(req.params.id, {
            $set: req.body
          }, {
            "new": true,
            runValidators: true
          }));

        case 6:
          updatedProduct = _context4.sent;

          if (updatedProduct) {
            _context4.next = 9;
            break;
          }

          return _context4.abrupt("return", res.status(404).json({
            error: 'Product not found.'
          }));

        case 9:
          res.json(updatedProduct);
          _context4.next = 16;
          break;

        case 12:
          _context4.prev = 12;
          _context4.t0 = _context4["catch"](0);
          console.error('Error in PUT /products/:id:', _context4.t0.message);
          res.status(500).json({
            error: 'Failed to update product.'
          });

        case 16:
        case "end":
          return _context4.stop();
      }
    }
  }, null, null, [[0, 12]]);
}); // DELETE /products/:id - Delete a product by ID

router["delete"]('/:id', authenticateToken, function _callee5(req, res) {
  var deletedProduct;
  return regeneratorRuntime.async(function _callee5$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _context5.prev = 0;
          _context5.next = 3;
          return regeneratorRuntime.awrap(Product.findByIdAndDelete(req.params.id));

        case 3:
          deletedProduct = _context5.sent;

          if (deletedProduct) {
            _context5.next = 6;
            break;
          }

          return _context5.abrupt("return", res.status(404).json({
            error: 'Product not found.'
          }));

        case 6:
          res.json(deletedProduct);
          _context5.next = 12;
          break;

        case 9:
          _context5.prev = 9;
          _context5.t0 = _context5["catch"](0);
          res.status(500).json({
            error: 'Failed to delete product.'
          });

        case 12:
        case "end":
          return _context5.stop();
      }
    }
  }, null, null, [[0, 9]]);
});
module.exports = router;