const { MongoClient, ObjectId } = require('mongodb');

let client;
let db;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/athlete_training';
    client = new MongoClient(uri);
    await client.connect();
    db = client.db('athlete_training');
    
    // Create indexes
    await db.collection('athletes').createIndex({ email: 1 }, { unique: true });
    await db.collection('training_sessions').createIndex({ athlete_id: 1 });
    await db.collection('training_sessions').createIndex({ date: -1 });
    await db.collection('users').createIndex({ email: 1 }, { unique: true });
    await db.collection('users').createIndex({ username: 1 }, { unique: true });
    
    console.log('Connected to MongoDB successfully');
    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return db;
};

const closeDB = async () => {
  if (client) {
    await client.close();
    console.log('MongoDB connection closed');
  }
};

module.exports = {
  connectDB,
  getDB,
  closeDB,
  ObjectId
};
