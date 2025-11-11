const express = require('express');
const { 
    createCourse, 
    getAllCourses, 
    getCourse, 
    updateCourse, 
    deleteCourse 
} = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware');
const { validateCourse, handleValidationErrors } = require('../middleware/validationMiddleware');

const router = express.Router();


router.get('/', getAllCourses);
router.get('/:id', getCourse);


router.use(protect);

router.post('/', validateCourse, handleValidationErrors, createCourse);
router.put('/:id', validateCourse, handleValidationErrors, updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;