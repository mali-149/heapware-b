const Course = require('../models/course');

// Create a course (no token required)
exports.createCourse = async (req, res) => {
    try {
        const { name, description, images, price, duration, userName, userImage, userId } = req.body;

        const c = new Course({
            name,
            description,
            images,
            price,
            duration,
            userId,      // now from request body
            userName,    // from request body
            userImage    // from request body
        });

        await c.save();
        res.status(201).json(c);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all courses (no token required)
exports.getCourses = async (req, res) => {
    try {
        const list = await Course.find(); // removed filtering by userId
        res.json(list);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update a course by ID (no token required)
exports.updateCourse = async (req, res) => {
    try {
        const c = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(c);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete a course by ID (no token required)
exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);

        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        res.status(200).json({ message: 'Course deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
