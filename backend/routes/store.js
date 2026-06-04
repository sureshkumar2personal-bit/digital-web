import express from 'express';
import { db } from '../config/inMemoryDB.js';
import { protect } from '../middleware/auth.js';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// GET /api/store/products
router.get('/products', async (req, res) => {
  try {
    let products = await db.find('products', { inStock: true });
    products.sort((a, b) => a.category.localeCompare(b.category) || a.price - b.price);

    res.json({
      success: true,
      count: products.length,
      products: products.map(p => ({
        id: p._id,
        name: p.name,
        price: p.price,
        description: p.description,
        icon: p.icon,
        color: p.color,
        category: p.category
      }))
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/store/create-order
router.post('/create-order', protect, [
  body('items').isArray({ min: 1 }).withMessage('At least one item required'),
  body('paymentMethod').optional().isIn(['karma', 'real_money'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { items, paymentMethod = 'karma' } = req.body;
    const userId = req.user._id;

    // Calculate total and verify products
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await db.findById('products', item.productId);
      if (!product || !product.inStock) {
        return res.status(400).json({
          success: false,
          message: `Product ${item.productId} not found or out of stock`
        });
      }

      totalAmount += product.price * item.quantity;
      orderItems.push({
        productId: product._id,
        quantity: item.quantity,
        priceAtPurchase: product.price
      });
    }

    // Check karma balance
    const user = await db.findById('users', userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (paymentMethod === 'karma' && user.karmaTotal < totalAmount) {
      return res.status(400).json({ success: false, message: 'Insufficient karma balance' });
    }

    // Deduct karma if needed
    if (paymentMethod === 'karma') {
      await db.updateOne('users', { _id: userId }, { $inc: { karmaTotal: -totalAmount } });
    }

    // Create order
    const order = await db.create('orders', {
      userId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      status: 'completed'
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order: {
        id: order._id,
        items: order.items,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: order.createdAt
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/store/orders
router.get('/orders', protect, async (req, res) => {
  try {
    const orders = await db.find('orders', { userId: req.user._id });
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      orders: orders.map(o => ({
        id: o._id,
        items: o.items.map(item => ({
          name: item.productId ? 'Product' : 'Unknown',
          icon: '📦',
          quantity: item.quantity,
          price: item.priceAtPurchase
        })),
        totalAmount: o.totalAmount,
        status: o.status,
        createdAt: o.createdAt
      }))
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

export default router;
