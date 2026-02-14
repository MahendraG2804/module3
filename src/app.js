const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const migrate = require('./db/migrations');

const app = express();

app.use(cors());
app.use(express.json());

let isMigrated = false;

app.use(async (req, res, next) => {
  if (!isMigrated) {
    await migrate();
    isMigrated = true;
  }
  next();
});

app.get('/', (req, res) => {
  res.send('Server is up and running!');
});

app.use('/api', routes);

app.use(errorHandler);

module.exports = app;