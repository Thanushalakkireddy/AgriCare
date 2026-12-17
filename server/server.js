import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import diseaseRoutes from './routes/diseaseRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import weatherRoutes from './routes/weatherRoutes.js';

dotenv.config();
const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
// Allow the Expo mobile app (native requests) and web clients to call the API.
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({ windowMs: 60_000, limit: 90 }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', app: 'AgriCare AI', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.use('/api/disease', diseaseRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/weather', weatherRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});
const port = process.env.PORT || 5000;
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB connected')).catch(err => console.error('MongoDB connection failed:', err.message));
} else console.warn('MONGODB_URI not configured; database-backed features will be unavailable.');
app.listen(port, '0.0.0.0', () => console.log(`AgriCare API running at http://localhost:${port} (LAN accessible on 0.0.0.0:${port})`));
