const Project = require('../models/project');

// Create a project — all info comes from req.body
const createProject = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            imageOrVideo,
            userId,
            userName,
            userImage
        } = req.body;

        // validate required fields
        if (!name || !description || price == null || !userId || !userName || !userImage) {
            return res.status(400).json({ message: 'Missing required field(s)' });
        }

        const newProject = new Project({
            name,
            description,
            price,
            imageOrVideo,
            userId,
            userName,
            userImage
        });

        await newProject.save();
        res.status(201).json({ message: 'Project created successfully', project: newProject });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get all projects for the authenticated user
const getProjects = async (req, res) => {
    try {
        // note: you could also filter by req.user.userId if you wish
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update project — all info from req.body
const updateProject = async (req, res) => {
    try {
        const updates = (({ name, description, price, imageOrVideo, userId, userName, userImage }) =>
            ({ name, description, price, imageOrVideo, userId, userName, userImage }))(req.body);

        const updated = await Project.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!updated) return res.status(404).json({ message: 'Project not found' });

        res.status(200).json({ message: 'Project updated successfully', project: updated });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete project
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });

        res.status(200).json({ message: 'Project deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { createProject, getProjects, updateProject, deleteProject };
