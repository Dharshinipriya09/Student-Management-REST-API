
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all students
router.get("/", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// Add a student
router.post("/", (req, res) => {
    const { name, register_number, email, department } = req.body;

    const sql = "INSERT INTO students (name, register_number, email, department) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, register_number, email, department], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(201).json({
            message: "Student added successfully",
            id: result.insertId
        });
    });
});

// Update a student
router.put("/:id", (req, res) => {
    const { name, register_number, email, department } = req.body;

    const sql = "UPDATE students SET name=?, register_number=?, email=?, department=? WHERE id=?";

    db.query(sql, [name, register_number, email, department, req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student updated successfully" });
    });
});

// Delete a student
router.delete("/:id", (req, res) => {
    db.query("DELETE FROM students WHERE id=?", [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student deleted successfully" });
    });
});

module.exports = router;
