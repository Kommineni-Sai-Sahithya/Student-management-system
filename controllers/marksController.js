
const Marks = require("../models/Marks");
const Student = require("../models/Student");

// Add Marks
const addMarks = async (req, res) => {
    try {
        const { email, subject, marksObtained, totalMarks } = req.body;

        if (!email || !subject || marksObtained == null || totalMarks == null) {
            return res.status(400).json({
                message: "Please provide all fields"
            });
        }

        if (
            typeof marksObtained !== "number" ||
            typeof totalMarks !== "number" ||
            marksObtained < 0 ||
            totalMarks <= 0 ||
            marksObtained > totalMarks
        ) {
            return res.status(400).json({
                message: "Invalid marks. Obtained marks must be between 0 and total marks."
            });
        }

        // Find student
        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Create marks
        const marks = await Marks.create({
            student: student._id,
            subject,
            marksObtained,
            totalMarks
        });

        res.status(201).json({
            message: "Marks added successfully",
            marks
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Marks already exist for this subject"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Error adding marks",
            error: error.message
        });
    }
};


// Update Marks
const updateMarks = async (req, res) => {
    try {
        const { marksObtained, totalMarks } = req.body;

        if (marksObtained == null || totalMarks == null) {
            return res.status(400).json({
                message: "Please provide marksObtained and totalMarks"
            });
        }

        if (
            typeof marksObtained !== "number" ||
            typeof totalMarks !== "number" ||
            marksObtained < 0 ||
            totalMarks <= 0 ||
            marksObtained > totalMarks
        ) {
            return res.status(400).json({
                message: "Invalid marks"
            });
        }

        const marks = await Marks.findOneAndUpdate(
            {
                student: req.params.studentId,
                subject: req.params.subject
            },
            {
                marksObtained,
                totalMarks
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!marks) {
            return res.status(404).json({
                message: "Marks record not found"
            });
        }

        res.status(200).json({
            message: "Marks updated successfully",
            marks
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Marks already exist for this subject"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Error updating marks",
            error: error.message
        });
    }
};


// Get All Marks of a Student
const getStudentMarks = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.params.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const marks = await Marks.find({
            student: student._id
        });

        res.status(200).json({
            student: student.name,
            totalSubjects: marks.length,
            marks
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student identifier",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error fetching student marks",
            error: error.message
        });
    }
};


// Calculate Result
const getStudentResult = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.params.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const marks = await Marks.find({
            student: student._id
        });

        const totalObtained = marks.reduce(
            (sum, record) => sum + record.marksObtained, 0
        );

        const totalPossible = marks.reduce(
            (sum, record) => sum + record.totalMarks, 0
        );

        const percentage = totalPossible === 0
            ? 0
            : (totalObtained / totalPossible) * 100;

        res.status(200).json({
            student: student.name,
            totalSubjects: marks.length,
            totalObtained,
            totalPossible,
            percentage: Number(percentage.toFixed(2)),
            marks
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student identifier",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error calculating student result",
            error: error.message
        });
    }
};


module.exports = {
    addMarks,
    updateMarks,
    getStudentMarks,
    getStudentResult
};
