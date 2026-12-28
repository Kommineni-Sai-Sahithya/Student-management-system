const express = require("express");
const router = express.Router();

const {
    markAttendance,
    getStudentAttendance,
    getAttendanceByDate,
    getAttendancePercentage
} = require("../controllers/attendanceController");

const protect = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Student attendance management
 */

/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Mark student attendance
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - date
 *               - status
 *             properties:
 *               email:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date
 *               status:
 *                 type: string
 *                 enum: [Present, Absent]
 *     responses:
 *       201:
 *         description: Attendance marked successfully
 *       400:
 *         description: Invalid or missing fields
 *       404:
 *         description: Student not found
 *       409:
 *         description: Attendance already exists for this date
 */
router.post("/", protect, markAttendance);

/**
 * @swagger
 * /api/attendance/student/{email}:
 *   get:
 *     summary: Get attendance records of a student
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Attendance records fetched successfully
 *       404:
 *         description: Student not found
 */
router.get("/student/:email", protect, getStudentAttendance);

/**
 * @swagger
 * /api/attendance/date/{date}:
 *   get:
 *     summary: Get attendance of all students on a particular date
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Attendance records fetched successfully
 *       400:
 *         description: Invalid date
 */
router.get("/date/:date", protect, getAttendanceByDate);

/**
 * @swagger
 * /api/attendance/percentage/{email}:
 *   get:
 *     summary: Calculate student attendance percentage
 *     tags: [Attendance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Attendance percentage calculated successfully
 *       404:
 *         description: Student not found
 */
router.get("/percentage/:email", protect, getAttendancePercentage);

module.exports = router;