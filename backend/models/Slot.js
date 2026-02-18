import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },       // YYYY-MM-DD
  dayNumber: { type: Number, required: true },  // 1-7
  topicNumber: { type: Number, required: true }, // 1-7
  month: { type: Number, required: true },      // 1-12
  year: { type: Number, required: true },
}, { timestamps: true });

slotSchema.index({ user: 1, date: 1, dayNumber: 1 }, { unique: true });

export default mongoose.model('Slot', slotSchema);
