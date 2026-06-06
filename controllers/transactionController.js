const pool = require('../config/db');

const generateInvoiceNumber = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `INV-${timestamp}-${random}`;
};

const getBalance = async (req, res) => {
  try {
    const email = req.user.email;

    const [users] = await pool.execute(
      'SELECT balance FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        status: 404,
        message: 'User tidak ditemukan',
        data: null,
      });
    }

    const balance = users[0].balance;

    return res.status(200).json({
      status: 0,
      message: 'Get Balance Berhasil',
      data: {
        balance: balance,
      },
    });
  } catch (error) {
    console.error('Get balance error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const topUp = async (req, res) => {
  try {
    const email = req.user.email;
    const { top_up_amount } = req.body;

    if (
      !top_up_amount ||
      isNaN(top_up_amount) ||
      parseInt(top_up_amount) <= 0
    ) {
      return res.status(400).json({
        status: 102,
        message:
          'Paramter amount hanya boleh angka dan tidak boleh lebih kecil dari 0',
        data: null,
      });
    }

    const amount = parseInt(top_up_amount);

    const [users] = await pool.execute(
      'SELECT id, balance FROM users WHERE email = ?',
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
    const newBalance = user.balance + amount;

    await pool.execute('UPDATE users SET balance = ? WHERE id = ?', [
      newBalance,
      user.id,
    ]);

    const invoiceNumber = generateInvoiceNumber();
    await pool.execute(
      `INSERT INTO transactions 
       (user_id, invoice_number, transaction_type, description, total_amount) 
       VALUES (?, ?, ?, ?, ?)`,
      [user.id, invoiceNumber, 'TOPUP', 'Top Up Balance', amount]
    );

    return res.status(200).json({
      status: 0,
      message: 'Top Up Balance berhasil',
      data: {
        balance: newBalance,
      },
    });
  } catch (error) {
    console.error('Top up error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const transaction = async (req, res) => {
  try {
    const email = req.user.email;
    const { service_code } = req.body;

    const [services] = await pool.execute(
      'SELECT id, service_tariff FROM services WHERE service_code = ?',
      [service_code]
    );

    if (services.length === 0) {
      return res.status(404).json({
        status: 102,
        message: 'Service ataus Layanan tidak ditemukan',
        data: null,
      });
    }

    const service = services[0];
    const tariff = service.service_tariff;

    const [users] = await pool.execute(
      'SELECT id, balance FROM users WHERE email = ?',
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

    if (user.balance < tariff) {
      return res.status(400).json({
        status: 102,
        message: 'Saldo anda tidak mencukupi',
        data: null,
      });
    }

    const newBalance = user.balance - tariff;
    await pool.execute('UPDATE users SET balance = ? WHERE id = ?', [
      newBalance,
      user.id,
    ]);

    const invoiceNumber = generateInvoiceNumber();
    await pool.execute(
      `INSERT INTO transactions 
       (user_id, invoice_number, service_code, transaction_type, description, total_amount) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        user.id,
        invoiceNumber,
        service_code,
        'PAYMENT',
        `Payment ${service_code}`,
        tariff,
      ]
    );

    return res.status(200).json({
      status: 0,
      message: 'Transaksi berhasil',
      data: {
        invoice_number: invoiceNumber,
        service_code: service_code,
        service_tariff: tariff,
        balance: newBalance,
      },
    });
  } catch (error) {
    console.error('Transaction error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

const getTransactionHistory = async (req, res) => {
  try {
    const email = req.user.email;
    let offset = parseInt(req.query.offset) || 0;
    let limit = parseInt(req.query.limit) || null;

    const [users] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        status: 404,
        message: 'User tidak ditemukan',
        data: null,
      });
    }

    const userId = users[0].id;

let query =
  'SELECT id, invoice_number, service_code, transaction_type, description, total_amount, created_on FROM transactions WHERE user_id = ? ORDER BY created_on DESC';

const params = [userId];

if (limit !== null) {
  query += ` LIMIT ${parseInt(limit)} OFFSET ${parseInt(offset)}`;
}

const [transactions] = await pool.execute(query, params);
    return res.status(200).json({
      status: 0,
      message: 'Get History Berhasil',
      data: {
        offset: offset,
        limit: limit,
        records: transactions,
      },
    });
  } catch (error) {
    console.error('Get transaction history error:', error);
    return res.status(500).json({
      status: 500,
      message: 'Internal server error',
      data: null,
    });
  }
};

module.exports = {
  getBalance,
  topUp,
  transaction,
  getTransactionHistory,
};
