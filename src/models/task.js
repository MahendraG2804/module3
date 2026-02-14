const taskRepository = require('../repositories/taskRepository');

module.exports = {
  create(data) {
    return taskRepository.create(data);
  },

  findAll() {
    return taskRepository.findAll();
  },

  findById(id) {
    return taskRepository.findById(id);
  },

  update(id, data) {
    return taskRepository.updateById(id, data);
  },

  delete(id) {
    return taskRepository.deleteById(id);
  }
};
