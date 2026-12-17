import axios from 'axios';
export async function classifyLeaf(file) {
  if (!process.env.CNN_API_URL) {
    // Explicitly marked demo fallback; never present this as a real model prediction.
    return { label: 'Model not configured', score: 0, demo: true };
  }
  const headers = { 'Content-Type': file.mimetype };
  if (process.env.CNN_API_TOKEN) headers.Authorization = `Bearer ${process.env.CNN_API_TOKEN}`;
  const { data } = await axios.post(process.env.CNN_API_URL, file.buffer, { headers, timeout: 45000, maxBodyLength: Infinity });
  const best = Array.isArray(data) ? data.sort((a, b) => b.score - a.score)[0] : data;
  const label = best?.label || best?.[0]?.label;
  const score = Number(best?.score ?? best?.[0]?.score ?? 0);
  if (!label) throw new Error('Classifier returned an unsupported response. Adapt cnnService.js to your model API response.');
  return { label, score, demo: false };
}
