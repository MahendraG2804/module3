const db = require('../db/knex');

class UserRepository {
  async create(data) {
    const [id] = await db('users').insert(data);
    return { id, ...data };
  }

  async updateById(id, data) {
    await db('users')
      .where({ id })
      .update(data);

    return this.findById(id);
  }

  async deleteById(id) {
    return db('users')
      .where({ id })
      .delete();
  }

  async findAll({ limit = 50, offset = 0 } = {}) {
    return db('users')
      .select(
        'id',
        'name',
        'email',
        'status',
        'created_at',
        'updated_at'
      )
      .limit(limit)
      .offset(offset);
  }

  async findById(id) {
    return db('users')
      .where({ id })
      .select(
        'id',
        'name',
        'email',
        'status',
        'created_at',
        'updated_at'
      )
      .first();
  }

  async findByEmail(email) {
    return db('users')
      .where({ email })
      .select(
        'id',
        'name',
        'email',
        'status'
      )
      .first();
  }

  //JOIN Reads

  async findUsersWithTeams({ limit = 50, offset = 0 } = {}) {
    return db('users as u')
      .leftJoin('teams as t', 't.ownerId', 'u.id')
      .select(
        'u.id',
        'u.name',
        'u.email',
        'u.status',
        't.id as team_id',
        't.name as team_name'
      )
      .limit(limit)
      .offset(offset);
  }
}

module.exports = new UserRepository();