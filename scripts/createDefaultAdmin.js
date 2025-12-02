import mongoose from 'mongoose';
import Admin from '../Server/models/Admin.js';
import dotenv from 'dotenv';

dotenv.config();

const createDefaultAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const existingAdmin = await Admin.findOne({ email: 'admin@admin.com' });
    
    if (existingAdmin) {
      console.log('Default admin already exists');
      return;
    }

    const admin = new Admin({
      name: 'Admin',
      email: 'admin@admin.com',
      password: 'admin123',
      role: 'admin'
    });

    await admin.save();
    console.log('Default admin created successfully');
    console.log('Email: admin@admin.com');
    console.log('Password: admin123');
    
  } catch (error) {
    console.error('Error creating default admin:', error);
  } finally {
    await mongoose.disconnect();
  }
};

createDefaultAdmin();