const { Student, Department } = require("../models");

// POST /api/departments
const createDepartment = async (req, res) => {
    try {
        const { name } = req.body;

        const department = await Department.create({
            name
        });

        res.status(201).json({
            message: "Department created successfully",
            department
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating department",
            error: error.message
        });
    }
};


// POST /api/students
const createStudent = async (req, res) => {
    try {
        const { name, email, DepartmentId } = req.body;

        const student = await Student.create({
            name,
            email,
            DepartmentId
        });

        res.status(201).json({
            message: "Student created successfully",
            student
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating student",
            error: error.message
        });
    }
};


// GET /api/departments
const getDepartments = async (req, res) => {
    try {
        const departments = await Department.findAll({
            include: Student
        });

        res.status(200).json({
            message: "Departments retrieved successfully",
            departments
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving departments",
            error: error.message
        });
    }
};

const addingValuesToStudentAndDepartmentTable = async (req, res) => {

    try {

        // Create Department
        const department = await Department.create(
            req.body.department
        );

        // Create Student and connect it with Department
        const student = await Student.create({
            ...req.body.student,
            DepartmentId: department.id
        });

        res.status(201).json({
            message: "Student and Department created successfully",
            department,
            student
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
};

module.exports = {
    createDepartment,
    createStudent,
    getDepartments,
    addingValuesToStudentAndDepartmentTable
};