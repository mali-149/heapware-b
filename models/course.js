const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    images: {
        type: [String], // Array of image URLs
        required: true,
    },
    likes: {
        type: Number,
        default: 0,
    },
    comments: {
        type: [String], // Array of comments
        default: [],
    },
    price: {
        type: Number,
        required: true,
    },
    duration: {
        type: String, // Duration like "5 hours" or "10 days"
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    userName: { // New field
        type: String,
        required: true,
    },
    userImage: { // New field
        type: String,
        required: true,
    },
}, {
    timestamps: true // Adds createdAt and updatedAt automatically
});

module.exports = mongoose.model('Course', courseSchema);
