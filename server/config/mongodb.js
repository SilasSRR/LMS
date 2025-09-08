import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB with URI:", process.env.MONGODB_URI);

    await mongoose.connect(process.env.MONGODB_URI)

    console.log("✅ MongoDB connection established");

    // Optional: listen to other connection events
    mongoose.connection.on('error', err => {
      console.error('MongoDB connection error:', err);
    });

  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1); // Stop server if DB connection fails
  }
};

export default connectDB;
