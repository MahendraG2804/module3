const teamService = require('../services/TeamService');

exports.createTeam = async (req, res) => {
  res.json(await teamService.createTeam(req.body));
};

exports.getTeams = async (req, res) => {
  res.json(await teamService.getTeams());
};

exports.updateTeam = async (req, res) => {
  res.json(
    await teamService.updateTeam(req.params.id, req.body)
  );
};

exports.deleteTeam = async (req, res) => {
  const id = await teamService.deleteTeam(req.params.id);
  res.json({ message: 'Team deleted successfully', id });
};
