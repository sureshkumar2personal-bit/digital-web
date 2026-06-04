// In-memory database for demo/development without MongoDB
class InMemoryDB {
  constructor() {
    this.collections = {
      users: new Map(),
      festivals: new Map(),
      activities: new Map(),
      inventory: new Map(),
      pilgrimages: new Map(),
      products: new Map(),
      orders: new Map()
    };
    this.idCounter = 1;
  }

  generateId() {
    return String(this.idCounter++);
  }

  // Generic CRUD operations
  async create(collection, data) {
    const id = this.generateId();
    const doc = { _id: id, ...data, createdAt: new Date() };
    this.collections[collection].set(id, doc);
    return doc;
  }

  async findById(collection, id) {
    return this.collections[collection].get(id) || null;
  }

  async findOne(collection, query) {
    for (const doc of this.collections[collection].values()) {
      let match = true;
      for (const [key, value] of Object.entries(query)) {
        if (doc[key] !== value) {
          match = false;
          break;
        }
      }
      if (match) return doc;
    }
    return null;
  }

  async find(collection, query = {}) {
    const results = [];
    for (const doc of this.collections[collection].values()) {
      let match = true;
      for (const [key, value] of Object.entries(query)) {
        if (doc[key] !== value) {
          match = false;
          break;
        }
      }
      if (match) results.push(doc);
    }
    return results;
  }

  async findOneAndUpdate(collection, query, update) {
    const doc = await this.findOne(collection, query);
    if (!doc) return null;

    const updated = { ...doc, ...update, updatedAt: new Date() };
    this.collections[collection].set(doc._id, updated);
    return updated;
  }

  async updateOne(collection, query, update) {
    const doc = await this.findOne(collection, query);
    if (!doc) return null;

    const updated = { ...doc, ...update, updatedAt: new Date() };
    this.collections[collection].set(doc._id, updated);
    return { modifiedCount: 1 };
  }

  async deleteOne(collection, query) {
    const doc = await this.findOne(collection, query);
    if (!doc) return { deletedCount: 0 };
    this.collections[collection].delete(doc._id);
    return { deletedCount: 1 };
  }

  async countDocuments(collection, query = {}) {
    return (await this.find(collection, query)).length;
  }

  // Clear all data (for testing)
  clear() {
    for (const collection of Object.keys(this.collections)) {
      this.collections[collection].clear();
    }
    this.idCounter = 1;
  }
}

// Initialize and seed data
const db = new InMemoryDB();

const seedDatabase = () => {
  // Seed products
  db.create('products', { name: 'Flower Bundle', price: 1, description: '10 fresh flowers', icon: '🌺', color: '#FF6B9D', category: 'flowers', inStock: true });
  db.create('products', { name: 'Fruit Pack', price: 2, description: '5 seasonal fruits', icon: '🍎', color: '#4CAF50', category: 'fruits', inStock: true });
  db.create('products', { name: 'Abhishekam Kit', price: 5, description: 'Water, milk, curd, honey, ghee', icon: '🥛', color: '#2196F3', category: 'pooja_items', inStock: true });
  db.create('products', { name: 'Festival Package', price: 10, description: 'Complete set for special days', icon: '🎁', color: '#FF9800', category: 'packages', inStock: true });
  db.create('products', { name: 'Premium Theme', price: 49, description: 'Golden pooja room theme', icon: '🎨', color: '#9C27B0', category: 'themes', inStock: true });

  // Seed festivals
  db.create('festivals', { name: 'Ekadasi', date: new Date('2026-05-15'), deity: 'Vishnu', description: 'Sacred day for Vishnu worship', rituals: ['Fast', 'Prayer', 'Bhajan'], color: '#3182CE' });
  db.create('festivals', { name: 'Karthigai Deepam', date: new Date('2026-11-18'), deity: 'Shiva', description: 'Festival of lights', rituals: ['Light lamps', 'Offerings', 'Pooja'], color: '#4A5568' });
  db.create('festivals', { name: 'Thai Pongal', date: new Date('2027-01-14'), deity: 'Surya', description: 'Harvest festival', rituals: ['Cook Pongal', 'Sun worship', 'Thanksgiving'], color: '#F59E0B' });

  console.log('✅ Seeded in-memory database');
};

export { db, seedDatabase };
