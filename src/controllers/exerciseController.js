const User = require('../models/user');
const Exercise = require('../models/exercise');

exports.addExercise = async (req, res) => {
    const { _id } = req.params;
    const { description, duration, date } = req.body;

    if (!description) return res.status(400).json({ error: 'Description is required' });
    if (duration === undefined || duration === null || duration === '') {
        return res.status(400).json({ error: 'Duration is required' });
    }

    const durationNum = Number(duration);
    if (isNaN(durationNum) || durationNum <= 0) {
        return res.status(400).json({ error: 'Duration must be a positive number' });
    }

    let exerciseDate;
    if (!date || date.trim().length === 0) {
        exerciseDate = new Date();
    } else {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dateRegex.test(date)) {
            return res.status(400).json({ error: 'Date must be in YYYY-MM-DD format' });
        }

        exerciseDate = new Date(date);
        if (isNaN(exerciseDate.getTime())) {
            return res.status(400).json({ error: 'Invalid date' });
        }
    }

    const formattedDate = exerciseDate.toISOString().split('T')[0];

    try {
        const user = await User.getUserById(_id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const exercise = await Exercise.addExercise({
            userId: _id,
            description,
            duration: Number(duration),
            date: formattedDate
        });

        res.json({
            userId: user.id,
            exerciseId: exercise.id,
            description: exercise.description,
            duration: exercise.duration,
            date: exerciseDate.toDateString()
        });
    } catch (err) {
        console.error('Database error:', err);
        res.status(500).json({ error: 'Database error' });
    }
};

