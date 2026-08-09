const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "studentdb",
    "root",
    "localhost@1234",
    {
        host: "localhost",
        dialect: "mysql"
    }
);

sequelize.authenticate()
    .then(() => {
        console.log("Connection to database is created");
    })
    .catch((error) => {
        console.log("Database connection failed:", error);
    });

module.exports = sequelize;

