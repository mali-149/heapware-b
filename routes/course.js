const express = require('express');
const { createCourse, getCourses, updateCourse, deleteCourse } = require('../controllers/coursecontroller');

const router = express.Router();

// No token validation required anymore
router.post('/', createCourse);
router.get('/', getCourses);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;
