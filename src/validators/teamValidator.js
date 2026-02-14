const User = require('../models/user');

async function validateOwnerExists(ownerId) {
  const owner = await User.findById(ownerId);
  if (!owner) {
    throw { status: 404, message: 'Owner not found' };
  }
}

function prepareTeamMembers(members, ownerId) {
  const parsed = members
    ? typeof members === 'string'
      ? JSON.parse(members)
      : members
    : [];

  if (ownerId && !parsed.includes(ownerId)) {
    parsed.unshift(ownerId);
  }

  return parsed;
}

module.exports = {
  validateOwnerExists,
  prepareTeamMembers
};
