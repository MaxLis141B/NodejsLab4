const mongoose = require('mongoose');
const studentService = require('../services/student.service');

const isValidObjectId = id => mongoose.Types.ObjectId.isValid(id);

const handleError = (res, err) => {
    if (err.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid student id' });
    }
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors)
            .map(e => e.message)
            .join(', ');
        return res.status(400).json({ message });
    }
    return res.status(500).json({ message: 'Internal server error' });
};

const getStudents = async (req, res) => {
    try {
        const students = await studentService.findAll();
        res.status(200).json(students);
    } catch (err) {
        handleError(res, err);
    }
};

const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid student id' });
        }
        const student = await studentService.findById(id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (err) {
        handleError(res, err);
    }
};

const createStudent = async (req, res) => {
    try {
        const student = await studentService.create(req.body);
        res.status(201).json(student);
    } catch (err) {
        handleError(res, err);
    }
};

const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid student id' });
        }
        const student = await studentService.updateById(id, req.body);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (err) {
        handleError(res, err);
    }
};

const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: 'Invalid student id' });
        }
        const student = await studentService.deleteById(id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(204).send();
    } catch (err) {
        handleError(res, err);
    }
};

module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent,
};
