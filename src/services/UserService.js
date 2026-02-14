const UserModel = require('../models/user');
const User = require('../domain/User');
const { validateEmailUniqueness } = require('../validators/userValidator');

class UserService {
  async createUser(data) {
    const user = new User(data);

    user.ensureValid();
    await validateEmailUniqueness(user.email);

    return UserModel.create(user.toPersistence());
  }

  async getAllUsers() {
    return UserModel.findAll();
  }

  async updateUser(id, data) {
    const existing = await UserModel.findById(id);
    if (!existing) throw { status: 404, message: 'User not found' };

    const user = new User({ ...existing, ...data });

    user.ensureValid();
    if (data.email) {
      await validateEmailUniqueness(user.email, user.id);
    }

    await UserModel.update(id, user.toPersistence());
    return UserModel.findById(id);
  }

  async deleteUser(id) {
    const user = await UserModel.findById(id);
    if (!user) throw { status: 404, message: 'User not found' };

    await UserModel.delete(id);
    return id;
  }
}

module.exports = new UserService();
