const express = require('express');
const router = express.Router();
const db = require('../db');

// Register a new student
router.post('/register', async (req, res) => {

    try {
        const { name, email, department, year, phone } = req.body;

        // Check required fields
        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            });
        }

        const sql = `
            INSERT INTO students
            (name, email, department, year, phone)
            VALUES (?, ?, ?, ?, ?)
        `;

        const values = [name, email, department, year, phone];

        const [result] = await db.execute(sql, values);

        res.status(201).json({
            message: 'Student registered successfully!',
            studentId: result.insertId
        });

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email already exists!'
            });
        }

        res.status(500).json({
            message: 'Registration failed',
            error: error.message
        });
    }
});

// GET API - Retrieve all students
router.get('/', async (req, res) => {

    try {
        const sql = 'SELECT * FROM students';

        const [students] = await db.execute(sql);

        res.status(200).json({
            message: 'Students retrieved successfully!',
            students: students
        });

    } catch (error) {

        res.status(500).json({
            message: 'Failed to retrieve students',
            error: error.message
        });
    }
});

// GET API - Retrieve student by ID
router.get('/:id', async (req, res) => {

    try {
        const { id } = req.params;

        const [students] = await db.execute(
            'SELECT * FROM students WHERE id = ?',
            [id]
        );

        if (students.length === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(students[0]);

    } catch (error) {

        res.status(500).json({
            message: 'Failed to retrieve student',
            error: error.message
        });
    }
});

// PUT API - Update student details
router.put('/:id', async (req, res) => {

    try {
        const { id } = req.params;

        const { name, email, department, year, phone } = req.body;

        const sql = `
            UPDATE students
            SET name = ?,
                email = ?,
                department = ?,
                year = ?,
                phone = ?
            WHERE id = ?
        `;

        const values = [
            name,
            email,
            department,
            year,
            phone,
            id
        ];

        const [result] = await db.execute(sql, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student updated successfully!'
        });

    } catch (error) {

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email already exists!'
            });
        }

        res.status(500).json({
            message: 'Update failed',
            error: error.message
        });
    }
});

// DELETE API - Delete student
router.delete('/:id', async (req, res) => {

    try {
        const { id } = req.params;

        const sql = 'DELETE FROM students WHERE id = ?';

        const [result] = await db.execute(sql, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully!'
        });

    } catch (error) {

        res.status(500).json({
            message: 'Delete failed',
            error: error.message
        });
    }
});

module.exports = router;