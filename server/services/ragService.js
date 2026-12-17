import Knowledge from '../models/Knowledge.js';
const fallback = [
 { crop:'Tomato', disease:'Early blight', symptoms:['Brown target-like spots on older leaves','Yellowing around lesions'], prevention:['Avoid overhead irrigation','Remove infected plant debris','Improve spacing and airflow'], treatmentGuidance:['Seek local agricultural extension advice for locally approved management options.'], source:'Starter guidance — verify with TNAU/ICAR or local KVK' },
 { crop:'Rice', disease:'Bacterial leaf blight', symptoms:['Water-soaked leaf edges','Yellowing and drying from leaf tips'], prevention:['Use locally recommended resistant varieties','Maintain field sanitation','Avoid excessive nitrogen'], treatmentGuidance:['Consult a local KVK for diagnosis and locally approved management.'], source:'Starter guidance — verify with TNAU/ICAR or local KVK' },
 { crop:'Potato', disease:'Late blight', symptoms:['Water-soaked dark lesions','White growth may appear under humid conditions'], prevention:['Use healthy certified seed','Monitor during cool, wet weather','Remove volunteer plants'], treatmentGuidance:['Seek prompt local expert advice; disease can spread rapidly.'], source:'Starter guidance — verify with TNAU/ICAR or local KVK' }
];
export async function retrieveContext(query) {
  const words = query.toLowerCase().split(/[^a-z]+/).filter(w => w.length > 3);
  let docs = [];
  if (process.env.MONGODB_URI) {
    try { docs = await Knowledge.find({ $or: [{ crop: new RegExp(words.join('|') || 'never-match', 'i') }, { disease: new RegExp(words.join('|') || 'never-match', 'i') }, { keywords: { $in: words } }] }).limit(4).lean(); } catch {}
  }
  return docs.length ? docs : fallback.filter(d => (d.crop + ' ' + d.disease + ' ' + d.symptoms.join(' ')).toLowerCase().split(/[^a-z]+/).some(w => words.includes(w))).slice(0, 3);
}
export async function findKnowledge(label) {
  const q = label.toLowerCase();
  if (process.env.MONGODB_URI) {
    try {
      const doc = await Knowledge.findOne({ $or: [{ disease: new RegExp(q.split(/[^a-z]+/).filter(w=>w.length>3).join('|') || 'no-match', 'i') }, { crop: new RegExp(q.split(/[^a-z]+/).filter(w=>w.length>3).join('|') || 'no-match', 'i') }] }).lean();
      if (doc) return doc;
    } catch {}
  }
  return fallback.find(d => q.includes(d.disease.toLowerCase()) || d.disease.toLowerCase().includes(q)) || null;
}
export { fallback };
