import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

async function addAdmin() {
  try {
    console.log("Connecting to database...");

    await mongoose.connect(process.env.MONGODB_URL);
    console.log(" Connected to MongoDB");

    const existingAdmin = await User.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log(" Admin already exists");
      return;
    }

    const adminUser = new User({
      name: "Admin",
      email: "admin@gmail.com",
      password: "eye78.......",
      role: "admin",
    });

    await adminUser.save();

    console.log("========================================");
    console.log("✅ ADMIN USER CREATED SUCCESSFULLY!");
    console.log("Email: admin@gmail.com");
    console.log("Password: eye78.......");
    console.log("Role: admin");
    console.log("========================================");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

addAdmin();
