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

const mongoose = require('mongoose');
const User = require('./models/User');

const registerUser = async (username, password) => {
    try {
        const newUser = new User({ username, password });
        await newUser.save();
        console.log('User registered successfully!');
    } catch (err) {
        console.error('Error registering user:', err.message);
    }
};

// Example usage
// registerUser('your-username', 'your-password');