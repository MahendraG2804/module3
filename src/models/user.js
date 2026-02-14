const userRepository = require('../repositories/userRepository');

module.exports = {
  create(data) {
    return userRepository.create(data);
  },

  findAll() {
    return userRepository.findAll();
  },

  findById(id) {
    return userRepository.findById(id);
  },

  findByEmail(email) {
    return userRepository.findByEmail(email);
  },

  update(id, data) {
    return userRepository.updateById(id, data);
  },

  delete(id) {
    return userRepository.deleteById(id);
  }
};