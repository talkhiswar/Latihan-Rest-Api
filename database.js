const sqlite3 = require('sqlite3').verbose();

// Membuat atau membuka file database bernama tasks.db
const db = new sqlite3.Database('./tasks.db', (err) => {
  if (err) {
    console.error('Gagal terhubung ke database:', err.message);
  } else {
    console.log('Terhubung ke database SQLite.');
  }
});

// Membuat tabel tasks jika belum ada
db.run(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER DEFAULT 0
  )
`);

module.exports = db;