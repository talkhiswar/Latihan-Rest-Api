const express = require('express');
const router = express.Router();
const db = require('../database');

// 1. READ: Ambil semua tugas (GET /api/tasks)
router.get('/', (req, res) => {
  db.all('SELECT * FROM tasks', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    
    // Ubah angka 0/1 dari SQLite menjadi boolean false/true
    const tasks = rows.map(row => ({
      ...row,
      completed: Boolean(row.completed)
    }));
    res.json(tasks);
  });
});

// 2. CREATE: Tambah tugas baru (POST /api/tasks)
router.post('/', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: 'Title wajib diisi' });

  db.run('INSERT INTO tasks (title, completed) VALUES (?, ?)', [title, 0], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({
      id: this.lastID,
      title,
      completed: false
    });
  });
});

// 3. UPDATE: Ubah data tugas (PUT /api/tasks/:id)
router.put('/:id', (req, res) => {
  const { title, completed } = req.body;
  const completedValue = completed !== undefined ? (completed ? 1 : 0) : undefined;

  db.run(
    'UPDATE tasks SET title = COALESCE(?, title), completed = COALESCE(?, completed) WHERE id = ?',
    [title, completedValue, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0) return res.status(404).json({ message: 'Tugas tidak ditemukan' });
      res.json({ message: 'Tugas berhasil diperbarui' });
    }
  );
});

// 4. DELETE: Hapus tugas (DELETE /api/tasks/:id)
router.delete('/:id', (req, res) => {
  db.run('DELETE FROM tasks WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0) return res.status(404).json({ message: 'Tugas tidak ditemukan' });
    res.json({ message: 'Tugas berhasil dihapus' });
  });
});

module.exports = router;