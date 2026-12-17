import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true }, email: { type: String, unique: true, required: true },
  password: { type: String, required: true }, preferredLanguage: { type: String, default: 'English' },
  location: String
}, { timestamps: true });
export default mongoose.model('User', userSchema);
