const TeamModel = require('../models/team');
const Team = require('../domain/Team');
const { validateOwnerExists } = require('../validators/teamValidator');

class TeamService {
  async createTeam(data) {
    const team = new Team({
      name: data.name,
      ownerId: data.ownerId,
      members: data.members || []
    });

    team.ensureNameAndOwner();
    await validateOwnerExists(team.ownerId);

    team.ensureOwnerIncluded();
    return TeamModel.create(team.toPersistence());
  }

  async getTeams() {
    const teams = await TeamModel.findAll();
    return teams.map(t => ({
      ...t,
      members: JSON.parse(t.members)
    }));
  }

  async updateTeam(id, data) {
    const existing = await TeamModel.findById(id);
    if (!existing) throw { status: 404, message: 'Team not found' };

    const team = new Team({
      ...existing,
      ...data,
      members: data.members
        ? JSON.parse(data.members)
        : JSON.parse(existing.members)
    });

    team.ensureOwnerIncluded();
    await TeamModel.update(id, team.toPersistence());

    return TeamModel.findById(id);
  }

  async deleteTeam(id) {
    const team = await TeamModel.findById(id);
    if (!team) throw { status: 404, message: 'Team not found' };

    await TeamModel.delete(id);
    return id;
  }
}

module.exports = new TeamService();
