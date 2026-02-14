const userService = require('../services/UserService');

exports.createUser = async (req, res) => {
  res.json(await userService.createUser(req.body));
};

exports.getAllUsers = async (req, res) => {
  res.json(await userService.getAllUsers());
};

exports.updateUser = async (req, res) => {
  res.json(
    await userService.updateUser(req.params.id, req.body)
  );
};

exports.deleteUser = async (req, res) => {
  const id = await userService.deleteUser(req.params.id);
  res.json({ message: 'User deleted successfully', id });
};
