import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['pooja', 'festival', 'pilgrimage', 'purchase', 'daily_vow', 'custom'],
    required: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  points: {
    type: Number,
    default: 0
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Index for quick user history lookup
activitySchema.index({ userId: 1, timestamp: -1 });

export default mongoose.models.Activity || mongoose.model('Activity', activitySchema);
