import express from 'express';
import { db } from '../config/inMemoryDB.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET /api/pilgrimage/progress/:userId
router.get('/progress/:userId', protect, async (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    let pilgrimage = await db.findOne('pilgrimages', { userId });

    if (!pilgrimage) {
      pilgrimage = await db.create('pilgrimages', {
        userId,
        currentDestination: null,
        kmCompleted: 0,
        kmTotal: 0,
        status: 'not_started',
        milestones: []
      });
    }

    res.json({
      success: true,
      pilgrimage: {
        currentDestination: pilgrimage.currentDestination,
        kmCompleted: pilgrimage.kmCompleted,
        kmTotal: pilgrimage.kmTotal,
        status: pilgrimage.status,
        milestones: pilgrimage.milestones,
        startedAt: pilgrimage.startedAt,
        completedAt: pilgrimage.completedAt
      }
    });
  } catch (error) {
    console.error('Get pilgrimage error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/pilgrimage/progress
router.post('/progress', protect, async (req, res) => {
  try {
    const userId = req.user._id;
    const { kmCompleted, kmTotal, status } = req.body;

    let pilgrimage = await db.findOne('pilgrimages', { userId });

    if (!pilgrimage) {
      pilgrimage = await db.create('pilgrimages', {
        userId,
        kmCompleted: kmCompleted || 0,
        kmTotal: kmTotal || 0,
        status: status || 'not_started',
        milestones: [],
        startedAt: null,
        completedAt: null
      });
    } else {
      const updates = {
        kmCompleted: kmCompleted || pilgrimage.kmCompleted,
        kmTotal: kmTotal || pilgrimage.kmTotal,
        status: status || pilgrimage.status,
        updatedAt: new Date()
      };

      if (status === 'in_progress' && !pilgrimage.startedAt) {
        updates.startedAt = new Date();
      }
      if (status === 'completed' && !pilgrimage.completedAt) {
        updates.completedAt = new Date();
      }

      await db.updateOne('pilgrimages', { _id: pilgrimage._id }, updates);
      pilgrimage = { ...pilgrimage, ...updates };
    }

    res.json({
      success: true,
      message: 'Progress updated',
      pilgrimage: {
        currentDestination: pilgrimage.currentDestination,
        kmCompleted: pilgrimage.kmCompleted,
        kmTotal: pilgrimage.kmTotal,
        status: pilgrimage.status,
        milestones: pilgrimage.milestones,
        startedAt: pilgrimage.startedAt,
        completedAt: pilgrimage.completedAt
      }
    });
  } catch (error) {
    console.error('Update pilgrimage error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
