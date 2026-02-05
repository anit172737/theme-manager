// lib/mongodb.ts
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";
console.log("MONGODB_URI", MONGODB_URI);
if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI is not defined in .env.local");
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

// Debug: Check if URI is correct (hide password)
const maskedURI = MONGODB_URI.replace(
  /mongodb\+srv:\/\/([^:]+):([^@]+)@/,
  "mongodb+srv://$1:****@"
);
console.log("🔗 Attempting to connect with:", maskedURI);

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

export async function connectToDatabase() {
  console.log("📊 Checking MongoDB connection...");

  if (cached.conn) {
    console.log("✅ Using cached MongoDB connection");
    return cached.conn;
  }

  if (!cached.promise) {
    console.log("🔄 Creating new MongoDB connection...");

    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000, // 10 seconds timeout
      socketTimeoutMS: 45000, // 45 seconds socket timeout
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongoose) => {
        console.log("✅ MongoDB connected successfully!");
        console.log(`📁 Database: ${mongoose.connection.db?.databaseName}`);
        console.log(`👤 Host: ${mongoose.connection.host}`);
        return mongoose;
      })
      .catch((error) => {
        console.error("❌ MongoDB connection failed:");
        console.error("Error name:", error.name);
        console.error("Error message:", error.message);
        console.error("Error code:", error.code);
        console.error("\n🔧 Troubleshooting steps:");
        console.error("1. Check if your IP is whitelisted in MongoDB Atlas");
        console.error("2. Verify your username/password in connection string");
        console.error("3. Ensure network connectivity (no firewall blocking)");
        console.error("4. Check if MongoDB Atlas cluster is running");
        cached.promise = null;
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    throw error;
  }
}

// Test connection function
export async function testConnection() {
  try {
    const conn = await connectToDatabase();
    return { success: true, message: "Connected to MongoDB!" };
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
      details: "Check: 1) IP Whitelist, 2) Credentials, 3) Network",
    };
  }
}
