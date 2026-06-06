const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

const pool = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const informationRoutes = require('./routes/informationRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.status(200).json({
    status: 0,
    message: 'API is running',
    data: null,
  });
});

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
  console.error(err);

  res.status(500).json({
    status: 500,
    message: 'Internal Server Error',
    data: null,
  });
});

(async () => {
  try {
    const connection = await pool.getConnection();
    connection.release();

    console.log('Database Connected');
  } catch (error) {
    console.error('Database Connection Failed');
    console.error(error.message);
  }
})();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;