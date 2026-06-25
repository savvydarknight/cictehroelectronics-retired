"use strict";

/* 
// User Login
// Rate limit for login route
const loginRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 login attempts per window
    message: 'Too many login attempts, please try again later.',
});

// Apply rate limiter only to /login
app.post('/login', loginRateLimiter, async (req, res) => {
    const { error } = userValidationSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { username, password } = req.body;

    // Find the user in MongoDB
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ error: 'User not found.' });

    // Validate password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials.' });

    // Generate JWT token
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ token });
});
 */
var mongoose = require('mongoose');

var User = require('./models/User');

var bcrypt = require('bcrypt');

var jwt = require('jsonwebtoken');

var userLogin = function userLogin(username, password) {
  var user, isValid, token;
  return regeneratorRuntime.async(function userLogin$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(User.findOne({
            username: username
          }));

        case 3:
          user = _context.sent;

          if (user) {
            _context.next = 7;
            break;
          }

          console.log('User not found.');
          return _context.abrupt("return");

        case 7:
          _context.next = 9;
          return regeneratorRuntime.awrap(bcrypt.compare(password, user.password));

        case 9:
          isValid = _context.sent;

          if (isValid) {
            _context.next = 13;
            break;
          }

          console.log('Invalid credentials.');
          return _context.abrupt("return");

        case 13:
          token = jwt.sign({
            username: username
          }, process.env.SECRET_KEY, {
            expiresIn: '1h'
          });
          console.log('Login successful. Token:', token);
          _context.next = 20;
          break;

        case 17:
          _context.prev = 17;
          _context.t0 = _context["catch"](0);
          console.error('Error logging in:', _context.t0.message);

        case 20:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 17]]);
}; // Example usage
// userLogin('your-username', 'your-password');