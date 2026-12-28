const express = require("express");
const router = express.Router();

const {
    addMarks,
    updateMarks,
    getStudentMarks,
    getStudentResult
} = require("../controllers/marksController");

const protect = require("../middleware/authMiddleware");

/**
 * @swagger
 * tags:
 *   name: Marks
 *   description: Student marks and results management
 */

/**
 * @swagger
 * /api/marks:
 *   post:
 *     summary: Add marks for a student
 *     tags: [Marks]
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
 *               - subject
 *               - marksObtained
 *               - totalMarks
 *             properties:
 *               email:
 *                 type: string
 *               subject:
 *                 type: string
 *               marksObtained:
 *                 type: number
 *               totalMarks:
 *                 type: number
 *     responses:
 *       201:
 *         description: Marks added successfully
 *       400:
 *         description: Invalid or missing fields
 *       404:
 *         description: Student not found
 *       409:
 *         description: Marks already exist for this subject
 */
router.post("/", protect, addMarks);

/**
 * @swagger
 * /api/marks/{studentId}/{subject}:
 *   put:
 *     summary: Update student marks for a subject
 *     tags: [Marks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: subject
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - marksObtained
 *               - totalMarks
 *             properties:
 *               marksObtained:
 *                 type: number
 *               totalMarks:
 *                 type: number
 *     responses:
 *       200:
 *         description: Marks updated successfully
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Marks record not found
 */
router.put("/:studentId/:subject", protect, updateMarks);

/**
 * @swagger
 * /api/marks/student/{email}:
 *   get:
 *     summary: Get all marks of a student
 *     tags: [Marks]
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
 *         description: Student marks fetched successfully
 *       404:
 *         description: Student not found
 */
router.get("/student/:email", protect, getStudentMarks);

/**
 * @swagger
 * /api/marks/result/{email}:
 *   get:
 *     summary: Calculate student result
 *     tags: [Marks]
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
 *         description: Student result calculated successfully
 *       404:
 *         description: Student not found
 */
router.get("/result/:email", protect, getStudentResult);

module.exports = router;