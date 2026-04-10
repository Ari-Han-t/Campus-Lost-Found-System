import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Item from '../models/Item.js';
import sampleItems from './sampleData.js';

dotenv.config();

const seedItems = async () => {
  try {
    await connectDB();
    await Item.deleteMany();
    await Item.insertMany(sampleItems);
    console.log('Sample items inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
};

seedItems();
