class Team {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.ownerId = data.ownerId;
    this.members = data.members || [];
  }

  ensureNameAndOwner() {
    if (!this.name || !this.ownerId) {
      throw { status: 400, message: 'Missing team data' };
    }
  }

  ensureOwnerIncluded() {
    if (!this.members.includes(this.ownerId)) {
      this.members.unshift(this.ownerId);
    }
  }

  toPersistence() {
    return {
      name: this.name,
      ownerId: this.ownerId,
      members: JSON.stringify(this.members)
    };
  }
}

module.exports = Team;
