const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Simple local SQLite database for the assignment
const dbPath = path.resolve(__dirname, 'finance.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');

    // Create appUsers Table
    db.run(`CREATE TABLE IF NOT EXISTS appUsers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      role TEXT,
      status TEXT
    )`, (err) => {
      if (err) {
        console.error('Error creating appUsers table:', err.message);
      } else {
        // Seed users to make manual testing easy
        db.get("SELECT COUNT(*) AS count FROM appUsers", (err, row) => {
          if (row && row.count === 0) {
            const insertUser = db.prepare(`INSERT INTO appUsers (name, role, status) VALUES (?, ?, ?)`);
            insertUser.run("Admin User", "admin", "active");
            insertUser.run("Analyst User", "analyst", "active");
            insertUser.run("Viewer User", "viewer", "active");
            insertUser.finalize();
            console.log("Seeded basic users for testing.");
          }
        });
      }
    });

    // Create records Table
    db.run(`CREATE TABLE IF NOT EXISTS records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL,
      type TEXT,
      category TEXT,
      date TEXT,
      notes TEXT
    )`, (err) => {
      if (err) {
        console.error('Error creating records table:', err.message);
      }
    });
  }
});

module.exports = db;
