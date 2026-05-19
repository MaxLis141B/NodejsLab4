const Student = require('../models/student.model');

const findAll = () => Student.find().sort({ createdAt: -1 });

const findById = id => Student.findById(id);

const create = data => Student.create(data);

const updateById = (id, data) =>
    Student.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const deleteById = id => Student.findByIdAndDelete(id);

module.exports = {
    findAll,
    findById,
    create,
    updateById,
    deleteById,
};
