import express from 'express';
import { db } from '../config/inMemoryDB.js';
import { optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/festivals
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { month, year } = req.query;
    let festivals = await db.find('festivals', {});

    if (month && year) {
      const startDate = new Date(Number(year), Number(month) - 1, 1);
      const endDate = new Date(Number(year), Number(month), 0);
      festivals = festivals.filter(f => {
        const fDate = new Date(f.date);
        return fDate >= startDate && fDate <= endDate;
      });
    }

    festivals.sort((a, b) => new Date(a.date) - new Date(b.date));

    res.json({
      success: true,
      count: festivals.length,
      festivals: festivals.map(f => ({
        id: f._id,
        name: f.name,
        date: new Date(f.date).toISOString().split('T')[0],
        deity: f.deity,
        description: f.description,
        rituals: f.rituals,
        color: f.color
      }))
    });
  } catch (error) {
    console.error('Get festivals error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/festivals/:id
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const festival = await db.findById('festivals', req.params.id);

    if (!festival) {
      return res.status(404).json({ success: false, message: 'Festival not found' });
    }

    res.json({
      success: true,
      festival: {
        id: festival._id,
        name: festival.name,
        date: new Date(festival.date).toISOString().split('T')[0],
        deity: festival.deity,
        description: festival.description,
        rituals: festival.rituals,
        color: festival.color
      }
    });
  } catch (error) {
    console.error('Get festival error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
