const pool = require('../config/db');
const path = require('path');
const fs = require('fs');

const getProfile = async (req, res) => {
  try {
    const email = req.user.email;

    const [users] = await pool.execute(
      'SELECT email, first_name, last_name, profile_image FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        status: 404,
        message: 'User tidak ditemukan',
        data: null,
      });
    }

    const user = users[0];

    return res.status(200).json({
      status: 0,
      message: 'Sukses',
      data: {
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        profile_image: user.profile_image || '',
      },
    });
  } catch (error) {
    console.error('Get profile error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const email = req.user.email;
    const { first_name, last_name } = req.body;

    await pool.execute(
      'UPDATE users SET first_name = ?, last_name = ? WHERE email = ?',
      [first_name, last_name, email]
    );

    const [users] = await pool.execute(
      'SELECT email, first_name, last_name, profile_image FROM users WHERE email = ?',
      [email]
    );

    const user = users[0];

    return res.status(200).json({
      status: 0,
      message: 'Update Pofile berhasil',
      data: {
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        profile_image: user.profile_image || '',
      },
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const uploadProfileImage = async (req, res) => {
  try {
    const email = req.user.email;

    if (!req.file) {
      return res.status(400).json({
        status: 102,
        message: 'File harus dipilih',
        data: null,
      });
    }

    const allowedMimes = ['image/jpeg', 'image/png'];
    if (!allowedMimes.includes(req.file.mimetype)) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({
        status: 102,
        message: 'Format Image tidak sesuai',
        data: null,
      });
    }

    const profileImage = `/uploads/${req.file.filename}`;

    await pool.execute(
      'UPDATE users SET profile_image = ? WHERE email = ?',
      [profileImage, email]
    );

    const [users] = await pool.execute(
      'SELECT email, first_name, last_name, profile_image FROM users WHERE email = ?',
      [email]
    );

    const user = users[0];

    return res.status(200).json({
      status: 0,
      message: 'Upload profile image berhasil',
      data: {
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        profile_image: user.profile_image || '',
      },
    });
  } catch (error) {
    console.error('Upload profile image error:', error);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfileImage,
};
