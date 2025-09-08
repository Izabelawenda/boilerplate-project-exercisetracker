const User = require('../models/user');

exports.createUser = async (req, res) => {
    let { username } = req.body;
    username = username.trim();
    if (!username) return res.status(400).json({ error: 'Username is required' });

    try {
        const user = await User.createUser(username);
        res.json(user);
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT') {
            res.status(400).json({ error: 'Username must be unique' });
        } else {
            res.status(500).json({ error: 'Database error' });
        }
    }
};

exports.getAllUsers = async (req, res) => {
    const users = await User.getAllUsers();
    res.json(users);
};
