import mongoose from 'mongoose';
import { db, seedDatabase } from './inMemoryDB.js';

let useInMemory = false;

const connect = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/digital_pooja';

  try {
    await mongoose.connect(mongoUri);
    console.log(`✅ MongoDB Connected: ${mongoose.connection.host}`);
    useInMemory = false;
    return mongoose;
  } catch (error) {
    console.log('⚠️  MongoDB connection failed, using in-memory storage');
    useInMemory = true;
    seedDatabase();
    return { connection: { host: 'in-memory' } };
  }
};

// Unified User model interface
export const UserModel = {
  async create(data) {
    if (useInMemory) {
      return await db.create('users', data);
    }
    return await mongoose.model('User').create(data);
  },

  async findById(id) {
    if (useInMemory) {
      return await db.findById('users', id);
    }
    return await mongoose.model('User').findById(id);
  },

  async findByEmail(email) {
    if (useInMemory) {
      const users = await db.find('users', { email });
      return users[0] || null;
    }
    return await mongoose.model('User').findOne({ email });
  },

  async findOneAndUpdate(query, update) {
    if (useInMemory) {
      return await db.findOneAndUpdate('users', query, update);
    }
    return await mongoose.model('User').findOneAndUpdate(query, update, { new: true });
  },

  async updateOne(query, update) {
    if (useInMemory) {
      return await db.updateOne('users', query, update);
    }
    return await mongoose.model('User').updateOne(query, update);
  }
};

// Unified Festival model
export const FestivalModel = {
  async find(query = {}) {
    if (useInMemory) {
      return await db.find('festivals', query);
    }
    return await mongoose.model('Festival').find(query);
  },

  async findById(id) {
    if (useInMemory) {
      return await db.findById('festivals', id);
    }
    return await mongoose.model('Festival').findById(id);
  },

  async countDocuments(query = {}) {
    if (useInMemory) {
      return await db.countDocuments('festivals', query);
    }
    return await mongoose.model('Festival').countDocuments(query);
  }
};

// Unified Pilgrimage model
export const PilgrimageModel = {
  async create(data) {
    if (useInMemory) {
      return await db.create('pilgrimages', data);
    }
    return await mongoose.model('Pilgrimage').create(data);
  },

  async findOne(query) {
    if (useInMemory) {
      const results = await db.find('pilgrimages', query);
      return results[0] || null;
    }
    return await mongoose.model('Pilgrimage').findOne(query);
  },

  async findOneAndUpdate(query, update) {
    if (useInMemory) {
      return await db.findOneAndUpdate('pilgrimages', query, update);
    }
    return await mongoose.model('Pilgrimage').findOneAndUpdate(query, update, { new: true });
  },

  async findById(id) {
    if (useInMemory) {
      return await db.findById('pilgrimages', id);
    }
    return await mongoose.model('Pilgrimage').findById(id);
  }
};

// Unified Inventory model
export const InventoryModel = {
  async findOne(query) {
    if (useInMemory) {
      const results = await db.find('inventory', query);
      return results[0] || null;
    }
    return await mongoose.model('Inventory').findOne(query);
  },

  async create(data) {
    if (useInMemory) {
      return await db.create('inventory', data);
    }
    return await mongoose.model('Inventory').create(data);
  },

  async findOneAndUpdate(query, update) {
    if (useInMemory) {
      return await db.findOneAndUpdate('inventory', query, update);
    }
    return await mongoose.model('Inventory').findOneAndUpdate(query, update, { new: true });
  }
};

// Unified Activity model
export const ActivityModel = {
  async create(data) {
    if (useInMemory) {
      return await db.create('activities', data);
    }
    return await mongoose.model('Activity').create(data);
  },

  async find(query = {}) {
    if (useInMemory) {
      let results = await db.find('activities', {});
      // Apply filters manually for in-memory
      if (query.userId) {
        results = results.filter(a => a.userId.toString() === query.userId.toString());
      }
      if (query.type) {
        results = results.filter(a => a.type === query.type);
      }
      if (query.sort) {
        const sortField = Object.keys(query.sort)[0];
        const sortOrder = Object.values(query.sort)[0];
        results.sort((a, b) => {
          const aVal = a[sortField];
          const bVal = b[sortField];
          return sortOrder === 1 ? new Date(aVal) - new Date(bVal) : new Date(bVal) - new Date(aVal);
        });
      }
      if (query.skip) {
        results = results.slice(query.skip);
      }
      if (query.limit) {
        results = results.slice(0, query.limit);
      }
      return results;
    }
    return await mongoose.model('Activity').find(query);
  },

  async countDocuments(query = {}) {
    if (useInMemory) {
      let results = await db.find('activities', {});
      if (query.userId) {
        results = results.filter(a => a.userId.toString() === query.userId.toString());
      }
      if (query.type) {
        results = results.filter(a => a.type === query.type);
      }
      return results.length;
    }
    return await mongoose.model('Activity').countDocuments(query);
  }
};

// Unified Product model
export const ProductModel = {
  async find(query = {}) {
    if (useInMemory) {
      return await db.find('products', query);
    }
    return await mongoose.model('Product').find(query);
  },

  async findById(id) {
    if (useInMemory) {
      return await db.findById('products', id);
    }
    return await mongoose.model('Product').findById(id);
  },

  async insertMany(data) {
    if (useInMemory) {
      for (const item of data) {
        await db.create('products', item);
      }
      return data;
    }
    return await mongoose.model('Product').insertMany(data);
  }
};

// Unified Order model
export const OrderModel = {
  async create(data) {
    if (useInMemory) {
      return await db.create('orders', data);
    }
    return await mongoose.model('Order').create(data);
  },

  async find(query) {
    if (useInMemory) {
      return await db.find('orders', query);
    }
    return await mongoose.model('Order').find(query);
  },

  async findOneAndUpdate(query, update) {
    if (useInMemory) {
      return await db.findOneAndUpdate('orders', query, update);
    }
    return await mongoose.model('Order').findOneAndUpdate(query, update, { new: true });
  }
};

export { db, seedDatabase };
export default { connect, UserModel, FestivalModel, PilgrimageModel, InventoryModel, ActivityModel, ProductModel, OrderModel };
