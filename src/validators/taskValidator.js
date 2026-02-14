const User = require('../models/user');
const Team = require('../models/team');

async function validateAssigneeExists(assigneeId) {
  if (!assigneeId) return;

  const user = await User.findById(assigneeId);
  if (!user) {
    throw { status: 404, message: 'User not found' };
  }
}

async function validateTeamExists(teamId) {
  if (!teamId) return;

  const team = await Team.findById(teamId);
  if (!team) {
    throw { status: 404, message: 'Team not found' };
  }
}

async function validateAssigneeAndTeam(assigneeId, teamId) {
  await validateAssigneeExists(assigneeId);
  await validateTeamExists(teamId);
}

module.exports = {
  validateAssigneeAndTeam
};
