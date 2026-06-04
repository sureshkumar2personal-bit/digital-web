import mongoose from 'mongoose';

const pilgrimageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  currentDestination: {
    type: String,
    default: null
  },
  kmCompleted: {
    type: Number,
    default: 0
  },
  kmTotal: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['not_started', 'in_progress', 'completed'],
    default: 'not_started'
  },
  milestones: [{
    name: String,
    km: Number,
    completed: {
      type: Boolean,
      default: false
    },
    completedAt: Date
  }],
  startedAt: {
    type: Date,
    default: null
  },
  completedAt: {
    type: Date,
    default: null
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Pilgrimage || mongoose.model('Pilgrimage', pilgrimageSchema);
