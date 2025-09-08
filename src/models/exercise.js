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
    let baseQuery = 'FROM exercises WHERE userId = ?';
    const params = [userId];

    if (from) {
        baseQuery += ' AND date >= ?';
        params.push(from);
    }
    if (to) {
        baseQuery += ' AND date <= ?';
        params.push(to);
    }

    const countQuery = `SELECT COUNT(*) as count ${baseQuery}`;
    const { count } = await db().get(countQuery, params);

    let rowsQuery = `SELECT * ${baseQuery} ORDER BY date ASC`;
    const rowsParams = [...params];
    if (limit) {
        rowsQuery += ' LIMIT ?';
        rowsParams.push(parseInt(limit));
    }
    const rows = await db().all(rowsQuery, rowsParams);

    return { count, rows };
};
