import mongoose from 'mongoose';
const knowledgeSchema = new mongoose.Schema({
  crop: String, disease: String, symptoms: [String], causes: [String],
  prevention: [String], treatmentGuidance: [String], source: String, keywords: [String]
}, { timestamps: true });
export default mongoose.model('Knowledge', knowledgeSchema);
