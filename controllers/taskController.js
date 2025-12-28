const taskStore = require("../data/taskStore");


exports.getAllTasks = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;

  const start = (page - 1) * limit;
  const end = page * limit;

  res.status(200).json({
    page,
    limit,
    totalTasks: taskStore.tasks.length,
    tasks: taskStore.tasks.slice(start, end)
  });
};


exports.getTaskById = (req, res) => {
  const id = parseInt(req.params.id);
  const task = taskStore.tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.status(200).json(task);
};


exports.createTask = (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required"
    });
  }

  const newTask = {
    id: taskStore.getNextId(),
    title,
    description,
    completed: false
  };

  taskStore.tasks.push(newTask);
  res.status(201).json(newTask);
};


exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, description, completed } = req.body;

  const task = taskStore.tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required"
    });
  }

  task.title = title;
  task.description = description;
  task.completed = completed ?? task.completed;

  res.status(200).json(task);
};


exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const index = taskStore.tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  taskStore.tasks.splice(index, 1);
  res.status(200).json({ message: "Task deleted successfully" });
};
