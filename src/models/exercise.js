const db = () => global.db;

exports.addExercise = async ({ userId, description, duration, date }) => {
    const result = await db().run(
        'INSERT INTO exercises (userId, description, duration, date) VALUES (?, ?, ?, ?)',
        [userId, description, duration, date]
    );
    return {
        exerciseId: result.lastID,
        userId,
        description,
        duration,
        date
    };
};

exports.getExercises = async ({ userId, from, to, limit }) => {
    let query = 'SELECT * FROM exercises WHERE userId = ?';
    const params = [userId];

    if (from) {
        query += ' AND date >= ?';
        params.push(from);
    }
    if (to) {
        query += ' AND date <= ?';
        params.push(to);
    }

    query += ' ORDER BY date ASC';
    if (limit) {
        query += ' LIMIT ?';
        params.push(parseInt(limit));
    }

    return db().all(query, params);
};
