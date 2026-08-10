const Student = require("./students");
const Course = require("./courses");
const StudentCourses = require("./studentCourses");


// Many-to-Many relationship

Student.belongsToMany(Course, {
    through: StudentCourses
});

Course.belongsToMany(Student, {
    through: StudentCourses
});


module.exports = {
    Student,
    Course,
    StudentCourses
};