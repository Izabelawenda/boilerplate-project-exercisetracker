const User = require('../models/user');
const Exercise = require('../models/exercise');

exports.getLogs = async (req, res) => {
    const { _id } = req.params;
    const { from, to, limit } = req.query;

    try {
        const user = await User.getUserById(_id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const logs = await Exercise.getExercises({ userId: _id, from, to, limit });

        const formattedLogs = logs.map(ex => ({
            description: ex.description,
            duration: ex.duration,
            date: new Date(ex.date).toDateString()
        }));

        res.json({
            _id: user.id,
            username: user.username,
            count: formattedLogs.length,
            log: formattedLogs
        });
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
};
