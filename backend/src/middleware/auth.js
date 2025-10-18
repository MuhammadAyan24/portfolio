const jwt = require('jsonwebtoken');
const env = require('../config/env');
const User = require('../models/User');

async function auth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return res.status(401).json({ ok: false, error: 'Unauthorized' });

    const payload = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(payload.id).select('-passwordHash');
    if (!user) return res.status(401).json({ ok: false, error: 'Unauthorized' });

    req.user = user;
    next();
  } catch (e) {
    return res.status(401).json({ ok: false, error: 'Invalid token' });
  }
}

module.exports = auth;
