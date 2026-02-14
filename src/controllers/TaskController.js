const taskService = require('../services/TaskService');

exports.createTask = async (req, res) => {
  const task = await taskService.createTask(req.body);
  res.json(task);
};

exports.getTasks = async (req, res) => {
  res.json(await taskService.getTasks());
};

exports.updateTask = async (req, res) => {
  const task = await taskService.updateTask(
    req.params.id,
    req.body
  );
  res.json(task);
};

exports.deleteTask = async (req, res) => {
  const id = await taskService.deleteTask(req.params.id);
  res.json({ message: 'Task deleted successfully', id });
};
