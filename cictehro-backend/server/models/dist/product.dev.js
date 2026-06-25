"use strict";

var mongoose = require('mongoose');

var productSchema = new mongoose.Schema({
  product_name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  description: {
    type: String
  },
  color: {
    type: String
  },
  image: {
    type: String
  },
  // Store the Cloudinary image URL
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  size: {
    type: String
  },
  manufacturer: {
    type: String,
    required: true
  },
  model: {
    type: String
  },
  release_date: {
    type: String
  },
  specifications: {
    type: String
  }
});
module.exports = mongoose.model('Product', productSchema);