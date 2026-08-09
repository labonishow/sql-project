const db = require("../utils/db-connection");


const addStudent = (req, res) => {
    const { name, email, age } = req.body;

    const insertQuery =
        "INSERT INTO students (name, email, age) VALUES (?, ?, ?)";

    db.execute(
        insertQuery,
        [name, email, age],
        (err, result) => {
            if (err) {
                console.error("Insert Error:", err);
                return res.status(500).json({
                    message: "Failed to insert student",
                    error: err.message
                });
            }

            console.log(
                `INSERT operation: Student added with ID ${result.insertId}`
            );

            res.status(201).json({
                message: "Student added successfully",
                studentId: result.insertId
            });
        }
    );
};


const getStudents = (req, res) => {
    const selectQuery = "SELECT * FROM students";

    db.execute(selectQuery, (err, results) => {
        if (err) {
            console.error("Fetch Error:", err);
            return res.status(500).json({
                message: "Failed to fetch students",
                error: err.message
            });
        }

        res.status(200).json(results);
    });
};


const getStudentById = (req, res) => {
    const { id } = req.params;

    const selectQuery = "SELECT * FROM students WHERE id = ?";

    db.execute(selectQuery, [id], (err, results) => {
        if (err) {
            console.error("Fetch Error:", err);
            return res.status(500).json({
                message: "Failed to fetch student",
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(results[0]);
    });
};


const updateStudent = (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body;

    const updateQuery = `
        UPDATE students
        SET name = ?, email = ?, age = ?
        WHERE id = ?
    `;

    db.execute(
        updateQuery,
        [name, email, age, id],
        (err, result) => {
            if (err) {
                console.error("Update Error:", err);
                return res.status(500).json({
                    message: "Failed to update student",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Student not found"
                });
            }

            console.log(`UPDATE operation: Student ID ${id} updated`);

            res.status(200).json({
                message: "Student updated successfully"
            });
        }
    );
};


const deleteStudent = (req, res) => {
    const { id } = req.params;

    const deleteQuery =
        "DELETE FROM students WHERE id = ?";

    db.execute(deleteQuery, [id], (err, result) => {
        if (err) {
            console.error("Delete Error:", err);
            return res.status(500).json({
                message: "Failed to delete student",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        console.log(`DELETE operation: Student ID ${id} deleted`);

        res.status(200).json({
            message: "Student deleted successfully"
        });
    });
};

module.exports = {
    addStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};