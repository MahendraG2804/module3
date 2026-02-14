class Task {
  constructor(data) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.priority = data.priority;
    this.status = data.status;
    this.assignee_id = data.assignee_id;
    this.team_id = data.team_id;
  }

  ensureTitle() {
    if (!this.title) {
      throw { status: 400, message: 'Title required' };
    }
  }

  toPersistence() {
    return {
      title: this.title,
      description: this.description,
      priority: this.priority,
      status: this.status,
      assignee_id: this.assignee_id,
      team_id: this.team_id
    };
  }
}

module.exports = Task;
