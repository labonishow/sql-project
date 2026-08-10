const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "busBookingSystem",
    "root",
    "localhost@1234",
    {
        host: "localhost",
        dialect: "mysql"
    }
);

module.exports = sequelize;