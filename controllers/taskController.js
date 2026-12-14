let tasks = [
  { id: 1, title: 'Belajar REST API', completed: false },
  { id: 2, title: 'Latihan Coding Express', completed: true }
];

exports.getAllTasks = (req, res) => {
  res.status(200).json(tasks);
};

exports.createTask = (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: 'Tugas tidak ditemukan' });
  }

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;

  res.status(200).json(task);
};

exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Tugas tidak ditemukan' });
  }

  tasks.splice(index, 1);
  res.status(200).json({ message: 'Tugas berhasil dihapus' });
};
