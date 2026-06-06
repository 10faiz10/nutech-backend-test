const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const register = async (req, res) => {
  console.log('REGISTER HIT');
  console.log(req.body);
  try {
    const { email, first_name, last_name, password } = req.body;

    if (!isValidEmail(email)) {
      return res.status(400).json({
        status: 102,
        message: 'Paramter email tidak sesuai format',
        data: null,
      });
    }

    if (!password || password.length < 8) {
      return res.status(400).json({
        status: 102,
        message: 'Parameter password minimal 8 karakter',
        data: null,
      });
    }

    const [existingUser] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({
        status: 102,
        message: 'Email sudah terdaftar',
        data: null,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.execute(
      'INSERT INTO users (email, first_name, last_name, password) VALUES (?, ?, ?, ?)',
      [email, first_name, last_name, hashedPassword]
    );

    return res.status(201).json({
      status: 0,
      message: 'Registrasi berhasil silahkan login',
      data: null,
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const login = async (req, res) => {
  console.log('LOGIN HIT');
  console.log(req.body);

  try {
    const { email, password } = req.body;

    if (!isValidEmail(email)) {
      return res.status(400).json({
        status: 102,
        message: 'Paramter email tidak sesuai format',
        data: null,
      });
    }

    const [users] = await pool.execute(
      'SELECT id, email, password FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        status: 103,
        message: 'Username atau password salah',
        data: null,
      });
    }

    const user = users[0];

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        status: 103,
        message: 'Username atau password salah',
        data: null,
      });
    }

    const token = jwt.sign(
      { email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '12h' }
    );

    return res.status(200).json({
      status: 0,
      message: 'Login Sukses',
      data: {
        token: token,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

module.exports = {
  register,
  login,
};
