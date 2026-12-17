import { GoogleGenAI } from '@google/genai';

const getClient = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const getModel = () => process.env.GEMINI_MODEL || 'gemini-2.5-flash';

export async function answerWithGemini(message, context, language) {
  if (!process.env.GEMINI_API_KEY) return `Assistant setup required: add GEMINI_API_KEY to server/.env to enable AI answers.\n\nFor now, use trusted local guidance from your agricultural university or nearest KVK. Do not apply pesticides based only on an unverified chatbot response.`;
  const ai = getClient();
  const sources = context.map(c => JSON.stringify(c)).join('\n');
  const prompt = `You are AgriCare AI, a cautious agricultural information assistant. Reply in ${language}. Use the retrieved context where relevant. Distinguish general information from confirmed diagnosis. Never invent pesticide doses, chemical recommendations, or guarantees. For high-risk crop disease, advise consulting a local KVK/agricultural officer. Cite the source names supplied in context.\nRetrieved context:\n${sources || 'No matching knowledge retrieved.'}\nFarmer question: ${message}`;
  const response = await ai.models.generateContent({ model: getModel(), contents: prompt });
  return response.text || 'I could not generate a response. Please try again.';
}

const UNCERTAIN = {
  cropName: 'Uncertain',
  diseaseName: 'Uncertain — needs a clearer image or expert review',
  confidence: 0,
  symptoms: [],
  causes: [],
  prevention: [],
  nextSteps: ['Retake a well-lit, close-up photo of a single leaf against a plain background.', 'Consult your local KVK or agricultural officer for confirmation.'],
  uncertain: true
};

function parseAnalysis(text) {
  if (!text) return { ...UNCERTAIN };
  const cleaned = text.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  let data;
  try { data = JSON.parse(cleaned); } catch { return { ...UNCERTAIN }; }
  const toStringArray = v => Array.isArray(v) ? v.map(String).filter(Boolean) : (v ? [String(v)] : []);
  const confidence = Math.max(0, Math.min(100, Math.round(Number(data.confidence) || 0)));
  const uncertain = data.uncertain === true || !data.diseaseName || confidence < 55;
  return {
    cropName: String(data.cropName || 'Uncertain'),
    diseaseName: uncertain && (!data.diseaseName || confidence < 55)
      ? (data.diseaseName && confidence >= 40 ? String(data.diseaseName) : UNCERTAIN.diseaseName)
      : String(data.diseaseName),
    confidence,
    symptoms: toStringArray(data.symptoms),
    causes: toStringArray(data.causes),
    prevention: toStringArray(data.prevention),
    nextSteps: toStringArray(data.nextSteps || data.guidance),
    uncertain
  };
}

// Real Gemini multimodal analysis of a crop leaf image. Never fabricates a confident diagnosis.
export async function analyzeLeafImage(file, language = 'English') {
  if (!process.env.GEMINI_API_KEY) {
    return { ...UNCERTAIN, uncertain: true, notice: 'AI analysis is not configured on the server (missing GEMINI_API_KEY).' };
  }
  const ai = getClient();
  const prompt = `You are AgriCare AI, a cautious plant-pathology screening assistant for farmers.
Analyse the attached crop leaf image and respond with ONLY a valid JSON object using exactly this schema (keys in English):
{
  "cropName": string,      // best guess of the crop, or "Uncertain"
  "diseaseName": string,   // best guess of the disease/pest, or "Uncertain — needs a clearer image or expert review"
  "confidence": number,    // honest integer 0-100 reflecting your certainty
  "symptoms": string[],    // visible symptoms actually observable in this image
  "causes": string[],      // likely causes / pathogens
  "prevention": string[],  // prevention and management recommendations
  "nextSteps": string[],   // safe, practical next steps for the farmer
  "uncertain": boolean     // true if the image is unclear, not a leaf, or you cannot identify it confidently
}
STRICT RULES:
- If the image is unclear, not a single crop leaf, or you are not confident, set "uncertain": true and "confidence" below 55 and use diseaseName "Uncertain — needs a clearer image or expert review".
- Never invent pesticide names or chemical doses. Do not give guarantees.
- Base symptoms only on what is visible. Do not fabricate.
- Write all human-readable text (symptoms, causes, prevention, nextSteps) in ${language}.
Return JSON only — no markdown, no commentary.`;
  const response = await ai.models.generateContent({
    model: getModel(),
    contents: [
      { role: 'user', parts: [
        { text: prompt },
        { inlineData: { mimeType: file.mimetype, data: file.buffer.toString('base64') } }
      ] }
    ],
    config: { responseMimeType: 'application/json' }
  });
  return parseAnalysis(response.text);
}
