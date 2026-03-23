const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI || 'mongodb+srv://sjeevithajeevi005_db_user:PFWpvHWLIoj1bCeM@cluster0.kchur0r.mongodb.net/garden-store';

  if (!mongoURI) {
    console.error('Error: MONGO_URI is not defined in environment variables or fallback');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
