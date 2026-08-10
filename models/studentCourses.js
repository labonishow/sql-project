const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const StudentCourses = sequelize.define("StudentCourses", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    }
});

module.exports = StudentCourses;