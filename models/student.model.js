const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: true,
            maxlength: 50,
            trim: true,
        },
        middleName: {
            type: String,
            maxlength: 50,
            trim: true,
        },
        lastName: {
            type: String,
            required: true,
            maxlength: 50,
            trim: true,
        },
        groupId: {
            type: Number,
            required: true,
        },
        birthDate: {
            type: Date,
            required: true,
        },
        address: {
            type: String,
            maxlength: 50,
            trim: true,
        },
        phoneNum: {
            type: String,
            maxlength: 12,
            trim: true,
        },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (_doc, ret) => {
                ret.id = ret._id.toString();
                delete ret._id;
                delete ret.__v;
                return ret;
            },
        },
    },
);

module.exports = mongoose.model('Student', studentSchema);
