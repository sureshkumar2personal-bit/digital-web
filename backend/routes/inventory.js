import express from 'express';
import { db } from '../config/inMemoryDB.js';
import { protect } from '../middleware/auth.js';
import { body } from 'express-validator';

const router = express.Router();

const updateInventoryValidation = [
  body('items').isObject().withMessage('Items must be an object'),
  body('action').isIn(['add', 'consume']).withMessage('Action must be add or consume')
];

// GET /api/inventory/:userId
router.get('/:userId', protect, async (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user._id.toString() !== userId) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    let inventory = await db.findOne('inventory', { userId });

    if (!inventory) {
      inventory = await db.create('inventory', {
        userId,
        items: {
          flowers: 0,
          fruits: 0,
          water: 0,
          gingellyOil: 0,
          sesameSeeds: 0,
          incense: 0,
          lampOil: 0
        }
      });
    }

    res.json({ success: true, items: inventory.items, updatedAt: inventory.updatedAt });
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/inventory/update
router.post('/update', protect, updateInventoryValidation, async (req, res) => {
  try {
    const { items, action } = req.body;
    const userId = req.user._id;

    let inventory = await db.findOne('inventory', { userId });

    if (!inventory) {
      inventory = await db.create('inventory', {
        userId,
        items: {
          flowers: 0,
          fruits: 0,
          water: 0,
          gingellyOil: 0,
          sesameSeeds: 0,
          incense: 0,
          lampOil: 0
        }
      });
    }

    // Update items
    for (const [item, qty] of Object.entries(items)) {
      if (inventory.items[item] !== undefined) {
        if (action === 'add') {
          inventory.items[item] += Number(qty);
        } else if (action === 'consume') {
          inventory.items[item] = Math.max(0, inventory.items[item] - Number(qty));
        }
      }
    }

    inventory.updatedAt = new Date();
    await db.updateOne('inventory', { _id: inventory._id }, { items: inventory.items, updatedAt: inventory.updatedAt });

    res.json({
      success: true,
      message: `Inventory ${action}ed`,
      items: inventory.items,
      updatedAt: inventory.updatedAt
    });
  } catch (error) {
    console.error('Update inventory error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
