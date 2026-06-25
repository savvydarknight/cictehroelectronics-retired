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

const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userLogin = async (username, password) => {
    try {
        const user = await User.findOne({ username });
        if (!user) {
            console.log('User not found.');
            return;
        }

        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            console.log('Invalid credentials.');
            return;
        }

        const token = jwt.sign({ username }, process.env.SECRET_KEY, { expiresIn: '1h' });
        console.log('Login successful. Token:', token);
    } catch (err) {
        console.error('Error logging in:', err.message);
    }
};

// Example usage
// userLogin('your-username', 'your-password');