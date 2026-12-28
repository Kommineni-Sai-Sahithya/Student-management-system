
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// Mark Attendance
const markAttendance = async (req, res) => {
    try {
        const { email, status, date } = req.body;

        if (!email || !status || !date) {
            return res.status(400).json({
                message: "Email, status and date are required"
            });
        }

        if (!["Present", "Absent"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Present or Absent"
            });
        }

        // Find student using email
        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        // Normalize date to start of the day (UTC)
        const attendanceDate = new Date(date);

        if (Number.isNaN(attendanceDate.getTime())) {
            return res.status(400).json({
                message: "Invalid date"
            });
        }

        attendanceDate.setUTCHours(0, 0, 0, 0);

        // Create attendance
        const attendance = await Attendance.create({
            student: student._id,
            date: attendanceDate,
            status
        });

        res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                message: "Attendance already marked for this student on this date"
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Error marking attendance",
            error: error.message
        });
    }
};


// Get Attendance of One Student
const getStudentAttendance = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.params.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const attendance = await Attendance.find({
            student: student._id
        }).sort({ date: -1 });

        res.status(200).json({
            student: student.name,
            totalRecords: attendance.length,
            attendance
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student identifier",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error fetching student attendance",
            error: error.message
        });
    }
};


// Get Attendance of All Students on a Date
const getAttendanceByDate = async (req, res) => {
    try {
        const attendanceDate = new Date(req.params.date);

        if (Number.isNaN(attendanceDate.getTime())) {
            return res.status(400).json({
                message: "Invalid date"
            });
        }

        attendanceDate.setUTCHours(0, 0, 0, 0);

        const attendance = await Attendance.find({
            date: attendanceDate
        }).populate("student", "name email course");

        res.status(200).json(attendance);

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid attendance data",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error fetching attendance by date",
            error: error.message
        });
    }
};


// Calculate Attendance Percentage
const getAttendancePercentage = async (req, res) => {
    try {
        const student = await Student.findOne({
            email: req.params.email
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const totalRecords = await Attendance.countDocuments({
            student: student._id
        });

        const presentRecords = await Attendance.countDocuments({
            student: student._id,
            status: "Present"
        });

        const percentage = totalRecords === 0
            ? 0
            : (presentRecords / totalRecords) * 100;

        res.status(200).json({
            student: student.name,
            totalClasses: totalRecords,
            present: presentRecords,
            absent: totalRecords - presentRecords,
            attendancePercentage: Number(percentage.toFixed(2))
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid student identifier",
                error: error.message
            });
        }

        return res.status(500).json({
            message: "Error calculating attendance percentage",
            error: error.message
        });
    }
};


module.exports = {
    markAttendance,
    getStudentAttendance,
    getAttendanceByDate,
    getAttendancePercentage
};
