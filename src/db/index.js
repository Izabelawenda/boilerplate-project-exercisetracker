const sqlite = require('sqlite');
const sqlite3 = require('sqlite3');

const initDb = async () => {
    const db = await sqlite.open({
        filename: './exercise-tracker.db',
        driver: sqlite3.Database,
    });

    await db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL
    )
  `);

    await db.run(`
    CREATE TABLE IF NOT EXISTS exercises (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      description TEXT NOT NULL,
      duration INTEGER NOT NULL,
      date TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id)
    )
  `);

    return db;
};

module.exports = initDb;
