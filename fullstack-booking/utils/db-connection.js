const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "bookingSystem",
    "root",
    "localhost@1234",
    {
        host: "localhost",
        dialect: "mysql"
    }
);

sequelize.authenticate()
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((error) => {
        console.log("Database connection failed:", error);
    });

module.exports = sequelize;