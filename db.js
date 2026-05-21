const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("MongoDB Connection Error:", error);
        process.exit(1);
    }
};

module.exports = connectDB;