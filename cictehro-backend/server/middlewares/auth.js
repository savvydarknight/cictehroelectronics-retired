const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authenticateToken = async (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).json({ error: 'Access denied.' });

    jwt.verify(token, process.env.SECRET_KEY, async (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token.' });

        const userExists = await User.findOne({ username: user.username });
        if (!userExists) return res.status(403).json({ error: 'User not found.' });

        req.user = user;
        next();
    });
};

module.exports = { authenticateToken };