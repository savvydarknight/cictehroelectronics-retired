"use strict";

var Joi = require('joi');

var productValidationSchema = Joi.object({
  product_name: Joi.string().required(),
  price: Joi.number().required(),
  description: Joi.string().allow(''),
  // Allow empty string
  color: Joi.string().allow(''),
  // Allow empty string
  manufacturer: Joi.string().required(),
  stock: Joi.number().min(0).required(),
  size: Joi.string().allow(''),
  // Allow empty string
  model: Joi.string().allow(''),
  // Allow empty string
  release_date: Joi.string().allow(''),
  // Allow empty string
  specifications: Joi.string().allow('') // Allow empty string

});
module.exports = {
  productValidationSchema: productValidationSchema
};