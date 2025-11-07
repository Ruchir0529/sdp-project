// server.js (ES module)
import 'dotenv/config';
import express from 'express';
import connectWithRetry from './config/db.js';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/election_monitor';

(async () => {
  try {
    await connectWithRetry(MONGO_URI, {}, 8, 2000);
    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  }
})();
