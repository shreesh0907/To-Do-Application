const mongoose = require("mongoose");

async function connectDB() {
  const databaseUrl = process.env.MONGO_URI;
  if (typeof databaseUrl !== "string" || !databaseUrl.trim()) {
    throw new Error("MONGO_URI must be configured before starting the API");
  }

  return mongoose.connect(databaseUrl);
}

module.exports = connectDB;
