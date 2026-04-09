const express = require('express');
const { pool } = require('../db');
const { User } = require('../models');

const router = express.Router();

/**
 * VULNERABLE PATH - string interpolation
 */
router.post('/login-vulnerable', async (req, res) => {
  const email = req.body.email ?? '';
  const password = req.body.password ?? '';

  const sql = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

  console.log('[vulnerable] SQL:', sql);

  try {
    const [rows] = await pool.query(sql);
    const ok = Array.isArray(rows) && rows.length > 0;

    return res.render('result', {
      success: ok,
      message: ok
        ? 'Authenticated (vulnerable path).'
        : 'Login failed (vulnerable path).',
      routeUsed: 'vulnerable',
      rowCount: Array.isArray(rows) ? rows.length : 0,
    });
  } catch (err) {
    console.error('[vulnerable] query error:', err.message);
    return res.render('result', {
      success: false,
      message: `Query error: ${err.message}`,
      routeUsed: 'vulnerable',
      rowCount: 0,
    });
  }
});

/**
 * SECURE PATH - parameterized query
 */
router.post('/login-secure', async (req, res) => {
  const email = req.body.email ?? '';
  const password = req.body.password ?? '';

  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';
  const params = [email, password];

  console.log('[secure] SQL:', sql);
  console.log('[secure] params:', params);

  try {
    const [rows] = await pool.execute(sql, params);
    const ok = Array.isArray(rows) && rows.length > 0;

    return res.render('result', {
      success: ok,
      message: ok
        ? 'Authenticated (secure path).'
        : 'Login failed (secure path).',
      routeUsed: 'secure',
      rowCount: Array.isArray(rows) ? rows.length : 0,
    });
  } catch (err) {
    console.error('[secure] query error:', err.message);
    return res.render('result', {
      success: false,
      message: `Query error: ${err.message}`,
      routeUsed: 'secure',
      rowCount: 0,
    });
  }
});

/**
 * SECURE PATH (ORM) - Sequelize findOne / where
 */
router.post('/login-sequelize', async (req, res) => {
  const email = req.body.email ?? '';
  const password = req.body.password ?? '';

  try {
    const user = await User.findOne({
      where: { email, password },
      logging: (sql) => console.log('[sequelize] SQL:', sql),
    });
    const ok = Boolean(user);

    return res.render('result', {
      success: ok,
      message: ok
        ? 'Authenticated (Sequelize ORM path).'
        : 'Login failed (Sequelize ORM path).',
      routeUsed: 'sequelize',
      rowCount: ok ? 1 : 0,
    });
  } catch (err) {
    console.error('[sequelize] query error:', err.message);
    return res.render('result', {
      success: false,
      message: `Query error: ${err.message}`,
      routeUsed: 'sequelize',
      rowCount: 0,
    });
  }
});

module.exports = router;
