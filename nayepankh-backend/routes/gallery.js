const router = require('express').Router();
const cloudinary = require('cloudinary').v2;
const multer = require('multer');
const db = require('../db');
const authMiddleware = require('../middleware/auth');

// ─── Cloudinary Config ──────────────────────────
const isCloudinaryConfigured = process.env.CLOUDINARY_CLOUD_NAME && 
                               process.env.CLOUDINARY_API_KEY && 
                               process.env.CLOUDINARY_API_SECRET;

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
  console.log('☁️ Cloudinary configured');
} else {
  console.log('⚠️ Cloudinary not configured - images stored as base64');
}

// ─── Multer Setup ──────────────────────────────
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB allowed
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, GIF, and WebP images are allowed'));
    }
  }
});

// ─── GET all images (public) ──────────────────
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM gallery_images ORDER BY uploaded_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Gallery fetch error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── POST upload image (admin only) ───────────
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided' });
  }

  if (req.file.size > 20 * 1024 * 1024) {
    return res.status(400).json({ error: 'File too large. Maximum size is 20MB.' });
  }
  
  const { caption, category } = req.body;
  let imageUrl;

  try {
    if (isCloudinaryConfigured) {
      // Upload to Cloudinary
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { 
            folder: 'nayepankh/gallery',
            transformation: [{ width: 800, height: 600, crop: 'limit' }]
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      imageUrl = uploadResult.secure_url;
    } else {
      // Fallback: base64 (works without Cloudinary)
      imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    }

    // Save to database
    const result = await db.query(
      'INSERT INTO gallery_images (url, caption, category) VALUES ($1, $2, $3) RETURNING *',
      [imageUrl, caption || '', category || 'impact']
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── DELETE image (admin only) ────────────────
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await db.query('DELETE FROM gallery_images WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Image not found' });
    }
    res.json({ success: true, message: 'Image deleted successfully' });
  } catch (err) {
    console.error('Delete error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ─── Multer error handler ────────────────────────
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 20MB.' });
    }
    return res.status(400).json({ error: err.message });
  }
  next(err);
});

module.exports = router;