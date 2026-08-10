const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "expenseApp",
    "root",
    "localhost@1234",
    {
        host: "localhost",
        dialect: "mysql"
    }
);

module.exports = sequelize;