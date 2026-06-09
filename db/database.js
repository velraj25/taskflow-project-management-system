const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./taskflow.db", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      priority TEXT,
      dueDate TEXT,
      status TEXT
    )
  `);
});

module.exports = db;