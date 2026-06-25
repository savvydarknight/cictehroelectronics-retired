"use strict";

var Joi = require('joi');

var userValidationSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().min(8).required()
});
module.exports = {
  userValidationSchema: userValidationSchema
};