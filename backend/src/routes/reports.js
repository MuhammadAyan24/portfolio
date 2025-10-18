const express = require('express');
const multer = require('multer');
const streamifier = require('streamifier');
const auth = require('../middleware/auth');
const cloudinary = require('../config/cloudinary');
const Report = require('../models/Report');
const { summarizeReport } = require('../services/gemini');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });

router.post('/upload', auth, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ ok: false, error: 'No file' });

    const title = req.body.title || req.file.originalname;

    // Upload to Cloudinary
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'auto', folder: 'healthmate/reports' },
      async (error, result) => {
        if (error) return next(error);
        try {
          const buffers = [req.file.buffer];
          const aiSummary = await summarizeReport({ buffers, fileType: req.file.mimetype, title });

          const fileType = req.file.mimetype.includes('pdf') ? 'pdf' : (req.file.mimetype.startsWith('image/') ? 'image' : 'other');

          const report = await Report.create({
            userId: req.user._id,
            title,
            fileUrl: result.secure_url,
            fileType,
            aiSummary,
          });

          res.json({ ok: true, report });
        } catch (e) {
          next(e);
        }
      }
    );

    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (e) {
    next(e);
  }
});

router.get('/', auth, async (req, res, next) => {
  try {
    const reports = await Report.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json({ ok: true, reports });
  } catch (e) {
    next(e);
  }
});

router.get('/:id', auth, async (req, res, next) => {
  try {
    const report = await Report.findOne({ _id: req.params.id, userId: req.user._id });
    if (!report) return res.status(404).json({ ok: false, error: 'Not found' });
    res.json({ ok: true, report });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
