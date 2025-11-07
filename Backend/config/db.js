// Backend/config/db.js
import mongoose from 'mongoose';

async function connectWithRetry(uri = process.env.MONGO_URI, opts = {}, retries = 8, delayMs = 2000) {
  if (!uri) throw new Error('MONGO_URI not provided');
  for (let i = 0; i < retries; i++) {
    try {
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        serverSelectionTimeoutMS: 10000,
        ...opts,
      });
      console.log('✅ MongoDB connected');
      return mongoose;
    } catch (err) {
      console.error(`❌ MongoDB connection attempt ${i + 1} failed: ${err.message}`);
      if (i + 1 === retries) throw err;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
}

export default connectWithRetry;
