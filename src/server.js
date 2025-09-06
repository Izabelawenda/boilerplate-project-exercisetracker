const express = require('express');
const cors = require('cors');
require('dotenv').config();
const initDb = require('./db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const userRoutes = require('./routes/users');
const exerciseRoutes = require('./routes/exercises');
const logRoutes = require('./routes/logs');

app.use('/api/users', userRoutes);
app.use('/api/users', exerciseRoutes);
app.use('/api/users', logRoutes);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

const start = async () => {
  global.db = await initDb();
  const listener = app.listen(process.env.PORT || 3000, () => {
    console.log('Server running on port ' + listener.address().port);
  });
};

start();
