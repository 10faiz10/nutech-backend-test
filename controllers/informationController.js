const pool = require('../config/db');

const getBanners = async (req, res) => {
  try {
    const [banners] = await pool.execute(
      'SELECT id, banner_name, banner_image, description FROM banners'
    );

    return res.status(200).json({
      status: 0,
      message: 'Sukses',
      data: banners,
    });
  } catch (error) {
    console.error('Get banners error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const getServices = async (req, res) => {
  try {
    const [services] = await pool.execute(
      'SELECT id, service_code, service_name, service_icon, service_tariff FROM services'
    );

    return res.status(200).json({
      status: 0,
      message: 'Sukses',
      data: services,
    });
  } catch (error) {
    console.error('Get services error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

module.exports = {
  getBanners,
  getServices,
};
