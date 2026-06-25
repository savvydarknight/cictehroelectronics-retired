"use strict";

var jwt = require('jsonwebtoken');

var User = require('../models/User');

var authenticateToken = function authenticateToken(req, res, next) {
  var token;
  return regeneratorRuntime.async(function authenticateToken$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          token = req.headers['authorization'];

          if (token) {
            _context2.next = 3;
            break;
          }

          return _context2.abrupt("return", res.status(401).json({
            error: 'Access denied.'
          }));

        case 3:
          jwt.verify(token, process.env.SECRET_KEY, function _callee(err, user) {
            var userExists;
            return regeneratorRuntime.async(function _callee$(_context) {
              while (1) {
                switch (_context.prev = _context.next) {
                  case 0:
                    if (!err) {
                      _context.next = 2;
                      break;
                    }

                    return _context.abrupt("return", res.status(403).json({
                      error: 'Invalid token.'
                    }));

                  case 2:
                    _context.next = 4;
                    return regeneratorRuntime.awrap(User.findOne({
                      username: user.username
                    }));

                  case 4:
                    userExists = _context.sent;

                    if (userExists) {
                      _context.next = 7;
                      break;
                    }

                    return _context.abrupt("return", res.status(403).json({
                      error: 'User not found.'
                    }));

                  case 7:
                    req.user = user;
                    next();

                  case 9:
                  case "end":
                    return _context.stop();
                }
              }
            });
          });

        case 4:
        case "end":
          return _context2.stop();
      }
    }
  });
};

module.exports = {
  authenticateToken: authenticateToken
};