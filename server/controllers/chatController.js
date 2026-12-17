import { answerWithGemini } from '../services/geminiService.js';
import { retrieveContext } from '../services/ragService.js';
export async function chat(req, res, next) {
  try {
    const message = String(req.body.message || '').trim();
    const language = req.body.language === 'Telugu' ? 'Telugu' : 'English';
    if (!message) return res.status(400).json({ message: 'Enter a question first.' });
    const context = await retrieveContext(message);
    const answer = await answerWithGemini(message, context, language);
    res.json({ answer, sources: context.map(x => x.source).filter(Boolean), demo: !process.env.GEMINI_API_KEY });
  } catch (err) { next(err); }
}
