import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/clinic-management';

(async () => {
  try {
    await mongoose.connect(uri);
    console.log('Test: connected to', uri);
    console.log('Mongoose readyState:', mongoose.connection.readyState); // 1 = connected
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Test: connection failed', err);
    process.exit(1);
  }
})();