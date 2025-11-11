const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Course title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Course description is required']
    },
    price: {
        type: Number,
        required: [true, 'Course price is required'],
        min: 0
    },
    duration: {
        type: String,
        required: [true, 'Course duration is required']
    },
    category: {
        type: String,
        required: [true, 'Course category is required'],
        trim: true
    },
    instructorName: {
        type: String,
        required: [true, 'Instructor name is required'],
        trim: true
    },
    courseImage: {
        type: String,
        default: ''
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Course', courseSchema);