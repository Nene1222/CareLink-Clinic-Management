import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/clinic-management';
(async () => {
  await mongoose.connect(uri);
  console.log('Connected to DB:', mongoose.connection.db.databaseName);
  const names = await mongoose.connection.db.listCollections().toArray();
  console.log('Collections:', names.map(n => n.name));
  await mongoose.disconnect();
})();