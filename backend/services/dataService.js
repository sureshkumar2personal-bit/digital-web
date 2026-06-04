import User from '../models/User.js';
import Festival from '../models/Festival.js';
import Pilgrimage from '../models/Pilgrimage.js';
import Inventory from '../models/Inventory.js';
import Activity from '../models/Activity.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { db, seedDatabase } from '../config/inMemoryDB.js';

const isMongoDB = typeof db === 'undefined' ? false : true; // MongoDB models are used when connected

// User operations
export const userService = {
  async create(userData) {
    if (isMongoDB) {
      return await User.create(userData);
    }
    const existing = await this.findByEmail(userData.email);
    if (existing) throw new Error('User already exists');
    return await db.create('users', userData);
  },

  async findById(id) {
    if (isMongoDB) {
      return await User.findById(id);
    }
    return await db.findById('users', id);
  },

  async findByEmail(email) {
    if (isMongoDB) {
      return await User.findOne({ email });
    }
    const users = await db.find('users', { email });
    return users[0] || null;
  },

  async updateKarma(id, points) {
    if (isMongoDB) {
      return await User.findByIdAndUpdate(id, { $inc: { karmaTotal: points } }, { new: true });
    }
    return await db.findOneAndUpdate('users', { _id: id }, { $inc: { karmaTotal: points } });
  },

  async updatePassword(id, hashedPassword) {
    if (isMongoDB) {
      return await User.findByIdAndUpdate(id, { password: hashedPassword }, { new: true });
    }
    return await db.findOneAndUpdate('users', { _id: id }, { password: hashedPassword });
  }
};

// Festival operations
export const festivalService = {
  async findAll(query = {}) {
    if (isMongoDB) {
      return await Festival.find(query).sort({ date: 1 });
    }
    let festivals = await db.find('festivals', query);
    return festivals.sort((a, b) => new Date(a.date) - new Date(b.date));
  },

  async findById(id) {
    if (isMongoDB) {
      return await Festival.findById(id);
    }
    return await db.findById('festivals', id);
  }
};

// Pilgrimage operations
export const pilgrimageService = {
  async findByUserId(userId) {
    if (isMongoDB) {
      return await Pilgrimage.findOne({ userId });
    }
    const pilgrimages = await db.find('pilgrimages', { userId });
    return pilgrimages[0] || null;
  },

  async create(data) {
    if (isMongoDB) {
      return await Pilgrimage.create(data);
    }
    return await db.create('pilgrimages', data);
  },

  async updateById(id, updates) {
    if (isMongoDB) {
      return await Pilgrimage.findByIdAndUpdate(id, updates, { new: true });
    }
    return await db.findOneAndUpdate('pilgrimages', { _id: id }, updates);
  }
};

// Inventory operations
export const inventoryService = {
  async findByUserId(userId) {
    if (isMongoDB) {
      return await Inventory.findOne({ userId });
    }
    const inventories = await db.find('inventory', { userId });
    return inventories[0] || null;
  },

  async create(data) {
    if (isMongoDB) {
      return await Inventory.create(data);
    }
    return await db.create('inventory', data);
  },

  async updateById(id, updates) {
    if (isMongoDB) {
      return await Inventory.findByIdAndUpdate(id, updates, { new: true });
    }
    return await db.findOneAndUpdate('inventory', { _id: id }, updates);
  }
};

// Activity operations
export const activityService = {
  async create(data) {
    if (isMongoDB) {
      return await Activity.create(data);
    }
    return await db.create('activities', data);
  },

  async findByUserId(userId, options = {}) {
    const { limit = 50, page = 1, type } = options;
    const skip = (Number(page) - 1) * Number(limit);

    if (isMongoDB) {
      const query = { userId };
      if (type) query.type = type;
      return await Activity.find(query)
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(Number(limit));
    }

    let activities = await db.find('activities', { userId });
    if (type) {
      activities = activities.filter(a => a.type === type);
    }
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    return activities.slice(skip, skip + Number(limit));
  },

  async countByUserId(userId, type) {
    if (isMongoDB) {
      return await Activity.countDocuments({ userId, ...(type && { type }) });
    }
    const activities = await db.find('activities', { userId, ...(type && { type }) });
    return activities.length;
  }
};

// Product operations
export const productService = {
  async findAll(query = {}) {
    if (isMongoDB) {
      return await Product.find(query).sort({ category: 1, price: 1 });
    }
    let products = await db.find('products', query);
    return products.sort((a, b) => a.category.localeCompare(b.category) || a.price - b.price);
  },

  async findById(id) {
    if (isMongoDB) {
      return await Product.findById(id);
    }
    return await db.findById('products', id);
  }
};

// Order operations
export const orderService = {
  async create(data) {
    if (isMongoDB) {
      return await Order.create(data);
    }
    return await db.create('orders', data);
  },

  async findByUserId(userId) {
    if (isMongoDB) {
      return await Order.find({ userId }).sort({ createdAt: -1 }).populate('items.productId', 'name icon');
    }
    const orders = await db.find('orders', { userId });
    return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
};
