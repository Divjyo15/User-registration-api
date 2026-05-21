const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./db');          // ✅ db import
const Validator = require('./middleware/validateUser'); // ✅ validator import

dotenv.config(); // ✅ Sabse pehle

const app = express();
app.use(express.json());

connectDB(); // ✅ DB connect

// Schema & Model (agar alag model file nahi hai toh yahan likhो)
const userSchema = new mongoose.Schema({
    name:  { type: String, required: [true, "Name is required"] },
    email: { type: String, required: [true, "Email is required"], unique: true },
    phone: { type: String, minlength: 10 }
});

const User = mongoose.model("User", userSchema);

// Route
app.post('/users', Validator, async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(200).json({ message: "User created successfully", user });
    } catch (error) {
        if (error.name === "ValidationError") return res.status(400).json({ error: error.message });
        if (error.code === 11000) return res.status(400).json({ success: false, message: "Email already exists" });
        res.status(500).json({ success: false, message: "Server Error" });
    }
});

app.listen(3000, () => console.log('Server is running on port 3000'));