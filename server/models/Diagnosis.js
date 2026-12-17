import mongoose from 'mongoose';
const diagnosisSchema = new mongoose.Schema({
  imageUrl: String, originalName: String, cropName: { type: String, default: 'Unknown' },
  diseaseName: { type: String, required: true }, confidence: { type: Number, default: 0 },
  symptoms: [String], causes: [String], prevention: [String], guidance: [String],
  needsReview: { type: Boolean, default: false }, source: String, userId: { type: String, default: 'guest' }
}, { timestamps: true });
export default mongoose.model('Diagnosis', diagnosisSchema);
