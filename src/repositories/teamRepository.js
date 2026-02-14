const db = require('../db/knex');

class TeamRepository {
  async create(data) {
    const [id] = await db('teams').insert(data);
    return { id, ...data };
  }

  async updateById(id, data) {
    await db('teams').where({ id }).update(data);
    return this.findById(id);
  }

  async deleteById(id) {
    return db('teams').where({ id }).delete();
  }

  async findAll({ limit = 50, offset = 0 } = {}) {
    return db('teams')
      .select(
        'id',
        'name',
        'ownerId',
        'members',
        'created_at',
        'updated_at'
      )
      .limit(limit)
      .offset(offset);
  }

  async findById(id) {
    return db('teams')
      .where({ id })
      .select(
        'id',
        'name',
        'ownerId',
        'members',
        'created_at',
        'updated_at'
      )
      .first();
  }

  //JOIN Reads

  async findAllWithOwner({ limit = 50, offset = 0 } = {}) {
    return db('teams as t')
      .leftJoin('users as u', 'u.id', 't.ownerId')
      .select(
        't.id',
        't.name',
        't.ownerId',
        't.members',
        't.created_at',
        't.updated_at',
        'u.id as owner_id',
        'u.name as owner_name',
        'u.email as owner_email'
      )
      .limit(limit)
      .offset(offset);
  }
}

module.exports = new TeamRepository();