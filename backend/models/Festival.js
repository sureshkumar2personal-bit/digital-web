import mongoose from 'mongoose';

const festivalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  deity: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  rituals: [{
    type: String,
    trim: true
  }],
  color: {
    type: String,
    default: '#FF6B35'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Festival || mongoose.model('Festival', festivalSchema);
