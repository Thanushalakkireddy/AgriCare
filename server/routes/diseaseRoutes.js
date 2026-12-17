import { Router } from 'express';
import multer from 'multer';
import { analyzeDisease, getHistory } from '../controllers/diseaseController.js';
const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (_req, file, cb) => {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)) return cb(new Error('Upload a JPG, PNG or WEBP image.'));
  cb(null, true);
} });
router.post('/analyze', upload.single('image'), analyzeDisease);
router.get('/history', getHistory);
export default router;
