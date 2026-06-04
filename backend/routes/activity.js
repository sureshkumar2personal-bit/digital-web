import express from 'express';
import { db } from '../config/inMemoryDB.js';
import { protect } from '../middleware/auth.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

const logActivityValidation = [
  body('type').isIn(['pooja', 'festival', 'pilgrimage', 'purchase', 'daily_vow', 'custom']).withMessage('Invalid activity type'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('points').optional().isInt({ min: 0 }).withMessage('Points must be non-negative')
];

// POST /api/activity/log
router.post('/log', protect, logActivityValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { type, description, points = 0, metadata = {} } = req.body;
    const userId = req.user._id;

    const activity = await db.create('activities', {
      userId,
      type,
      description,
      points,
      metadata
    });

    // Update user karma
    await db.updateOne('users', { _id: userId }, { $inc: { karmaTotal: points } });

    res.status(201).json({
      success: true,
      message: 'Activity logged successfully',
      activity: {
        id: activity._id,
        type: activity.type,
        description: activity.description,
        points: activity.points,
        timestamp: activity.timestamp
      }
    });
  } catch (error) {
    console.error('Log activity error:', error);
    res.status(500).json({ success: false, message: 'Server error logging activity' });
  }
});

// GET /api/activity/log/:userId
router.get('/log/:userId', protect, async (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const { limit = 50, page = 1, type } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const query = { userId };
    if (type) query.type = type;

    let activities = await db.find('activities', query);
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    const paginated = activities.slice(skip, skip + Number(limit));

    res.json({
      success: true,
      activities: paginated.map(a => ({
        id: a._id,
        type: a.type,
        description: a.description,
        points: a.points,
        timestamp: a.timestamp
      })),
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: activities.length,
        pages: Math.ceil(activities.length / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get activity error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching activity' });
  }
});

export default router;
