const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    createTime: {
        type: Date,
        default: Date.now,
    },
    likes: {
        type: Number,
        default: 0,
    },
    comments: {
        type: [String],  // Array of comments
        default: [],
    },
    imageOrVideo: {
        type: String,  // This will store the URL or path to image/video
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
});

module.exports = mongoose.model('Project', projectSchema);
