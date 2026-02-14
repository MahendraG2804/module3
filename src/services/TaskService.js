const TaskModel = require('../models/task');
const Task = require('../domain/Task');
const { TASK_PRIORITY, TASK_STATUS } = require('../constants/taskConstants');
const { validateAssigneeAndTeam } = require('../validators/taskValidator');

class TaskService {
  buildTask(data) {
    return new Task({
      ...data,
      priority: data.priority || TASK_PRIORITY.MEDIUM,
      status: data.status || TASK_STATUS.TODO
    });
  }

  async createTask(data) {
    const task = this.buildTask(data);

    task.ensureTitle();
    await validateAssigneeAndTeam(task.assignee_id, task.team_id);

    return TaskModel.create(task.toPersistence());
  }

  async getTasks() {
    return TaskModel.findAll();
  }

  async updateTask(id, data) {
    const existing = await TaskModel.findById(id);
    if (!existing) throw { status: 404, message: 'Task not found' };

    const task = this.buildTask({ ...existing, ...data });

    task.ensureTitle();
    await validateAssigneeAndTeam(task.assignee_id, task.team_id);

    return TaskModel.update(id, task.toPersistence());
  }

  async deleteTask(id) {
    const task = await TaskModel.findById(id);
    if (!task) throw { status: 404, message: 'Task not found' };

    await TaskModel.delete(id);
    return id;
  }
}

module.exports = new TaskService();
