const mongoose = require("mongoose");

const marksSchema = new mongoose.Schema({

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    },

    subject: {
        type: String,
        required: true,
        trim: true
    },

    marksObtained: {
        type: Number,
        required: true,
        min: 0
    },

    totalMarks: {
        type: Number,
        required: true,
        min: 1
    }

}, {
    timestamps: true
});

// Prevent duplicate subject entries for a student
marksSchema.index(
    { student: 1, subject: 1 },
    { unique: true }
);

const Marks = mongoose.model("Marks", marksSchema);

module.exports = Marks;