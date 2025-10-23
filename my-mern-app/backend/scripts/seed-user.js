import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../src/models/user.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/clinic-management';

async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    const email = 'Admin@gmail.com';
    const password = '123456';
    const name = 'Admin';

    const existing = await User.findOne({ email });
    if (existing) {
      console.log('User already exists:', email);
      await mongoose.disconnect();
      return;
    }

    const hash = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hash });
    await user.save();
    console.log('Created user:', email);
    await mongoose.disconnect();
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

main();