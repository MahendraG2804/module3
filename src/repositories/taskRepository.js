const db = require('../db/knex');

class TaskRepository {

  async create(data) {
    const [id] = await db('tasks').insert(data);
    return { id, ...data };
  }

  async updateById(id, data) {
    await db('tasks').where({ id }).update(data);
    return this.findById(id);
  }

  async deleteById(id) {
    return db('tasks').where({ id }).delete();
  }

  async findAll({ limit = 50, offset = 0 } = {}) {
    return db('tasks')
      .select(
        'id',
        'title',
        'description',
        'priority',
        'status',
        'assignee_id',
        'team_id',
        'created_at',
        'updated_at'
      )
      .limit(limit)
      .offset(offset);
  }

  async findById(id) {
    return db('tasks')
      .where({ id })
      .select(
        'id',
        'title',
        'description',
        'priority',
        'status',
        'assignee_id',
        'team_id',
        'created_at',
        'updated_at'
      )
      .first();
  }

  //JOIN Reads

  async findAllWithAssigneeAndTeam({ limit = 50, offset = 0 } = {}) {
    return db('tasks as t')
      .leftJoin('users as u', 'u.id', 't.assignee_id')
      .leftJoin('teams as tm', 'tm.id', 't.team_id')
      .select(
        't.id',
        't.title',
        't.description',
        't.priority',
        't.status',
        't.created_at',
        't.updated_at',
        'u.id as assignee_id',
        'u.name as assignee_name',
        'u.email as assignee_email',
        'tm.id as team_id',
        'tm.name as team_name'
      )
      .limit(limit)
      .offset(offset);
  }

  async findByIdWithRelations(id) {
    return db('tasks as t')
      .leftJoin('users as u', 'u.id', 't.assignee_id')
      .leftJoin('teams as tm', 'tm.id', 't.team_id')
      .where('t.id', id)
      .select(
        't.id',
        't.title',
        't.description',
        't.priority',
        't.status',
        't.created_at',
        't.updated_at',
        'u.id as assignee_id',
        'u.name as assignee_name',
        'u.email as assignee_email',
        'tm.id as team_id',
        'tm.name as team_name'
      )
      .first();
  }
}

module.exports = new TaskRepository();