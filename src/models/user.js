const db = () => global.db;

exports.createUser = async (username) => {
    const result = await db().run(
        'INSERT INTO users (username) VALUES (?)',
        [username]
    );
    return { id: result.lastID, username };
};

exports.getAllUsers = async () => {
    return db().all('SELECT id, username FROM users');
};

exports.getUserById = async (id) => {
    return db().get('SELECT * FROM users WHERE id = ?', [id]);
};
