const teamRepository = require('../repositories/teamRepository');

module.exports = {
  create(data) {
    return teamRepository.create(data);
  },

  findAll() {
    return teamRepository.findAll();
  },

  findById(id) {
    return teamRepository.findById(id);
  },

  update(id, data) {
    return teamRepository.updateById(id, data);
  },

  delete(id) {
    return teamRepository.deleteById(id);
  }
};
