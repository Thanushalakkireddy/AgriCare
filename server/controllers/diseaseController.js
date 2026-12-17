import Diagnosis from '../models/Diagnosis.js';
import { analyzeLeafImage } from '../services/geminiService.js';

export async function analyzeDisease(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ message: 'Please upload a crop leaf image.' });
    const language = req.body.language === 'Telugu' ? 'Telugu' : 'English';
    const analysis = await analyzeLeafImage(req.file, language);
    const result = {
      cropName: analysis.cropName,
      diseaseName: analysis.diseaseName,
      confidence: analysis.confidence,
      symptoms: analysis.symptoms,
      causes: analysis.causes,
      prevention: analysis.prevention,
      guidance: analysis.nextSteps,
      needsReview: analysis.uncertain,
      source: 'Google Gemini multimodal screening'
    };
    if (process.env.MONGODB_URI && !analysis.notice) {
      try {
        const saved = await Diagnosis.create({ ...result, originalName: req.file.originalname, userId: 'guest' });
        result.id = saved._id;
      } catch (saveErr) {
        console.error('Failed to save diagnosis:', saveErr.message);
      }
    }
    res.json({
      ...result,
      uncertain: analysis.uncertain,
      demo: false,
      notice: analysis.notice || 'AI screening only. Confirm with a qualified agricultural officer before treatment.'
    });
  } catch (err) { next(err); }
}

export async function getHistory(_req, res, next) {
  try {
    if (!process.env.MONGODB_URI) return res.json([]);
    res.json(await Diagnosis.find({ userId: 'guest' }).sort({ createdAt: -1 }).limit(50).lean());
  } catch (err) { next(err); }
}
