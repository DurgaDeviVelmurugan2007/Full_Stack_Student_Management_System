
const db = require('../config/db');

// Get all students
exports.getStudents = (req, res) => {
    db.query('SELECT * FROM students', (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
};

// Add a student
exports.addStudent = (req, res) => {
    const { name, email, age, course } = req.body;

    const sql = 'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)';

    db.query(sql, [name, email, age || null, course], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: 'Student added successfully!',
            id: result.insertId
        });
    });
};

// Update a student
exports.updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email, age, course } = req.body;

    const sql = 'UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?';

    db.query(sql, [name, email, age || null, course, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student updated successfully!' });
    });
};

// Delete a student
exports.deleteStudent = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM students WHERE id = ?', [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }

        res.json({ message: 'Student deleted successfully!' });
    });
};
