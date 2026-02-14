const knex = require('knex');
const path = require('path');
const fs = require('fs');

// Vercel allows write access ONLY to /tmp
const isVercel = !!process.env.VERCEL;

const dbPath = isVercel
  ? path.join('/tmp', 'task_management.db')
  : path.join(__dirname, '..', 'database', 'task_management.db');

// Ensure folder exists (local only)
if (!isVercel) {
  const dbDir = path.dirname(dbPath);
  if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });
}

const db = knex({
  client: 'sqlite3',
  connection: {
    filename: dbPath,
  },
  useNullAsDefault: true,
});

module.exports = db;