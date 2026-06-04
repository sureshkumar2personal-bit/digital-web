import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  items: {
    flowers: { type: Number, default: 0 },
    fruits: { type: Number, default: 0 },
    water: { type: Number, default: 0 },
    gingellyOil: { type: Number, default: 0 },
    sesameSeeds: { type: Number, default: 0 },
    incense: { type: Number, default: 0 },
    lampOil: { type: Number, default: 0 }
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.models.Inventory || mongoose.model('Inventory', inventorySchema);
