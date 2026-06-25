"use strict";

var express = require('express');

var router = express.Router();

var bcrypt = require('bcrypt');

var jwt = require('jsonwebtoken');

var User = require('../models/User');

var _require = require('../validations/userValidation'),
    userValidationSchema = _require.userValidationSchema;

var rateLimit = require('express-rate-limit'); // Rate limit for login route


var loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  // 15 minutes
  max: 5,
  // Limit each IP to 5 login attempts per window
  message: 'Too many login attempts, please try again later.'
}); // POST /register

router.post('/register', function _callee(req, res) {
  var _userValidationSchema, error, _req$body, username, password, existingUser, newUser;

  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _userValidationSchema = userValidationSchema.validate(req.body), error = _userValidationSchema.error;

          if (!error) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            error: error.details[0].message
          }));

        case 3:
          _req$body = req.body, username = _req$body.username, password = _req$body.password; // Check if user already exists

          _context.next = 6;
          return regeneratorRuntime.awrap(User.findOne({
            username: username
          }));

        case 6:
          existingUser = _context.sent;

          if (!existingUser) {
            _context.next = 9;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            error: 'Username already exists.'
          }));

        case 9:
          // Save the user to MongoDB
          newUser = new User({
            username: username,
            password: password
          });
          _context.next = 12;
          return regeneratorRuntime.awrap(newUser.save());

        case 12:
          res.status(201).json({
            message: 'User registered successfully!'
          });

        case 13:
        case "end":
          return _context.stop();
      }
    }
  });
}); // POST /login

router.post('/login', loginRateLimiter, function _callee2(req, res) {
  var _userValidationSchema2, error, _req$body2, username, password, user, isValid, token;

  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _userValidationSchema2 = userValidationSchema.validate(req.body), error = _userValidationSchema2.error;

          if (!error) {
            _context2.next = 3;
            break;
          }

          return _context2.abrupt("return", res.status(400).json({
            error: error.details[0].message
          }));

        case 3:
          _req$body2 = req.body, username = _req$body2.username, password = _req$body2.password; // Find the user in MongoDB

          _context2.next = 6;
          return regeneratorRuntime.awrap(User.findOne({
            username: username
          }));

        case 6:
          user = _context2.sent;

          if (user) {
            _context2.next = 9;
            break;
          }

          return _context2.abrupt("return", res.status(404).json({
            error: 'User not found.'
          }));

        case 9:
          _context2.next = 11;
          return regeneratorRuntime.awrap(bcrypt.compare(password, user.password));

        case 11:
          isValid = _context2.sent;

          if (isValid) {
            _context2.next = 14;
            break;
          }

          return _context2.abrupt("return", res.status(401).json({
            error: 'Invalid credentials.'
          }));

        case 14:
          // Generate JWT token
          token = jwt.sign({
            username: username
          }, process.env.SECRET_KEY, {
            expiresIn: '1h'
          });
          res.json({
            token: token
          });

        case 16:
        case "end":
          return _context2.stop();
      }
    }
  });
});
module.exports = router;