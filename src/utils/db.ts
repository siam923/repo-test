import mongoose from 'mongoose';

// BUG: Hardcoded connection string with credentials
const MONGO_URI = 'mongodb://admin:password123@prod-db.example.com:27017/taskdb';

export async function connectDB() {
  // BUG: No error handling, no retry logic
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
}
