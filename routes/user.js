// routes/user.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const User = require('../models/user'); // Import the User model

const router = express.Router();

// Configure multer to handle image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // Appends timestamp to file name
    }
});

const upload = multer({ storage: storage });

// Route to update user profile
router.put('/update-profile/:id', upload.single('image'), async (req, res) => {
    try {
        const { name, email, age } = req.body;
        const userId = req.params.id;

        // Find the user by ID
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Handle image upload if provided
        const imagePath = req.file ? req.file.path : user.image; // Use existing image if none is uploaded

        // Update user fields
        user.name = name || user.name;
        user.email = email || user.email;
        user.age = age || user.age;
        user.image = imagePath; // Update image if a new one is uploaded

        // Save the updated user
        await user.save();
        res.status(200).json({ message: 'User profile updated successfully', user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/user/:id - Get user profile info
router.get('/user/:id', async (req, res) => {
    try {
        const userId = req.params.id;

        // Find user by ID
        const user = await User.findById(userId).select('name email age image');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


module.exports = router;
