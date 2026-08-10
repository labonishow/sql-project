const express = require("express");

const router = express.Router();


const {  createDepartment,
    createStudent,
    getDepartments,addingValuesToStudentAndDepartmentTable } = require("../controllers/studentController");


// POST /api/departments
router.post("/departments", createDepartment);


// POST /api/students
router.post("/students", createStudent);


// GET /api/departments
router.get("/departments", getDepartments);






router.post("/students",addingValuesToStudentAndDepartmentTable);


module.exports = router;