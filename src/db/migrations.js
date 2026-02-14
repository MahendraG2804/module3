const db = require('./knex');

async function migrate() {
  // USERS
  if (!(await db.schema.hasTable('users'))) {
    await db.schema.createTable('users', (table) => {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.string('email').notNullable().unique();
      table.string('status').defaultTo('ACTIVE');
      table.timestamps(true, true);
    });
  }

  // TEAMS
  if (!(await db.schema.hasTable('teams'))) {
    await db.schema.createTable('teams', (table) => {
      table.increments('id').primary();
      table.string('name').notNullable();
      table.integer('ownerId').references('id').inTable('users');
      table.text('members');
      table.timestamps(true, true);
    });
  }

  // TASKS
  if (!(await db.schema.hasTable('tasks'))) {
    await db.schema.createTable('tasks', (table) => {
      table.increments('id').primary();
      table.string('title').notNullable();
      table.text('description');
      table.integer('assignee_id').references('id').inTable('users');
      table.integer('team_id').references('id').inTable('teams');
      table.string('priority').defaultTo('MEDIUM');
      table.string('status').defaultTo('TODO');
      table.timestamps(true, true);
    });
  }

  console.log('SQLite migration ensured');
}

module.exports = migrate;
