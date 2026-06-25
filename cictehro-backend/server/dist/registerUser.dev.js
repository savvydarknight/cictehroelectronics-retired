"use strict";

/* // User Registration

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
});

const User = mongoose.model('User', userSchema);

const userValidationSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().min(8).required(),
});

app.post('/register', async (req, res) => {
    const { error } = userValidationSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { username, password } = req.body;

    // Validate username and password presence
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required.' });
    }

    // Password policy
    if (password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    }
    if (!/[A-Z]/.test(password)) {
        return res.status(400).json({ error: 'Password must contain at least one uppercase letter.' });
    }
    if (!/[0-9]/.test(password)) {
        return res.status(400).json({ error: 'Password must contain at least one number.' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ error: 'Username already exists.' });


    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the user to MongoDB
    const newUser = new User({ username, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully!' });
});

 */
var mongoose = require('mongoose');

var User = require('./models/User');

var registerUser = function registerUser(username, password) {
  var newUser;
  return regeneratorRuntime.async(function registerUser$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          newUser = new User({
            username: username,
            password: password
          });
          _context.next = 4;
          return regeneratorRuntime.awrap(newUser.save());

        case 4:
          console.log('User registered successfully!');
          _context.next = 10;
          break;

        case 7:
          _context.prev = 7;
          _context.t0 = _context["catch"](0);
          console.error('Error registering user:', _context.t0.message);

        case 10:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 7]]);
}; // Example usage
// registerUser('your-username', 'your-password');