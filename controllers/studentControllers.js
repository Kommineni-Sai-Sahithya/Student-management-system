
const Student = require("../models/Student");

// Add a new student
const addStudent = async (req, res) => {

    const { name, email, age, course, gender } = req.body;

    try {
        if (!name || !email || !age || !course || !gender) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (age <= 0 || age > 100) {
            return res.status(400).json({
                message: "Age must be between 1 and 100"
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }

        if (!["Male", "Female", "Other"].includes(gender)) {
            return res.status(400).json({
                message: "Gender must be Male, Female, or Other"
            });
        }

        const student = new Student({
            name,
            email,
            age,
            course,
            gender
        });

        const savedStudent = await student.save();

        res.status(201).json({
            message: "Student added successfully",
            student: savedStudent
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Student with this email already exists"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Error adding student",
            error: error.message
        });
    }
};


// Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students fetched successfully",
            students: students
        });

    } catch (error) {
        return res.status(500).json({
            message: "Error fetching students",
            error: error.message
        });
    }
};


// Get student by email
const getStudentByEmail = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.params.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Mail not found"
            });
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student: student
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student identifier",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error fetching student",
            error: error.message
        });
    }
};


// Update student
const updateStudent = async (req, res) => {
    try {
        const { name, email, age, course, gender } = req.body;

        if (age !== undefined && (age <= 0 || age > 100)) {
            return res.status(400).json({
                message: "Age must be between 1 and 100"
            });
        }

        if (email !== undefined) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email)) {
                return res.status(400).json({
                    message: "Please enter a valid email address"
                });
            }
        }

        if (gender !== undefined && !["Male", "Female", "Other"].includes(gender)) {
            return res.status(400).json({
                message: "Gender must be Male, Female, or Other"
            });
        }

        const allowedFields = ["name", "email", "age", "course", "gender"];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const updatedStudent = await Student.findOneAndUpdate(
            { email: req.params.email },
            updates,
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student fetched successfully",
            student: updatedStudent
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Error updating student",
            error: error.message
        });
    }
};


// Delete student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findOneAndDelete({
            email: req.params.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        return res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student identifier",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error deleting student",
            error: error.message
        });
    }
};


module.exports = {
    addStudent,
    getAllStudents,
    getStudentByEmail,
    updateStudent,
    deleteStudent
};
