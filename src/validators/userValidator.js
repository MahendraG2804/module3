const User = require('../models/user');

function validateUserInput(data) {
  if (!data.name || !data.email) {
    throw { status: 400, message: 'Invalid user data' };
  }
}

async function validateEmailUniqueness(email, currentUserId = null) {
  const existing = await User.findByEmail(email);
  if (existing && existing.id !== currentUserId) {
    throw { status: 400, message: 'Email already in use' };
  }
}

module.exports = {
  validateUserInput,
  validateEmailUniqueness
};
