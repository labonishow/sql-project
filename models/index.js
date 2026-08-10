const Student = require("./students");
const Department = require("./department");

// One-to-Many relationship
Department.hasMany(Student);
Student.belongsTo(Department);

module.exports = {
    Student,
    Department
};