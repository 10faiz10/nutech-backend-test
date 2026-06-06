const express = require('express');
const cors = require('cors');
require('dotenv').config();
console.log('DB_HOST =', process.env.DB_HOST);
console.log('DB_PORT =', process.env.DB_PORT);
console.log('DB_USER =', process.env.DB_USER);
console.log('DB_NAME =', process.env.DB_NAME);

console.log(process.env.JWT_SECRET);
const app = express();
app.get('/', (req, res) => {
  res.send('Railway OK');
});

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const informationRoutes = require('./routes/informationRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

app.use('/', authRoutes);
app.use('/', profileRoutes);
app.use('/', informationRoutes);
app.use('/', transactionRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: 404,
    message: 'Not Found',
    data: null,
  });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    status: 500,
    message: 'Internal Server Error',
    data: null,
  });
});

const PORT = process.env.PORT || 3000;
const pool = require('./config/db');

(async () => {
  try {
    const conn = await pool.getConnection();
    console.log('DATABASE CONNECTED');
    conn.release();
  } catch (err) {
    console.error('DATABASE ERROR:', err);
  }
})();
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
