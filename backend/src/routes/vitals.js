const express = require('express');
const auth = require('../middleware/auth');
const Vital = require('../models/Vital');

const router = express.Router();

router.post('/', auth, async (req, res, next) => {
  try {
    const { type, systolic, diastolic, value, unit, recordedAt, note } = req.body;
    if (!type) return res.status(400).json({ ok: false, error: 'type is required' });

    const vital = await Vital.create({
      userId: req.user._id,
      type,
      systolic,
      diastolic,
      value,
      unit,
      recordedAt,
      note,
    });

    res.json({ ok: true, vital });
  } catch (e) {
    next(e);
  }
});

router.get('/', auth, async (req, res, next) => {
  try {
    const vitals = await Vital.find({ userId: req.user._id }).sort({ recordedAt: -1 });
    res.json({ ok: true, vitals });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
