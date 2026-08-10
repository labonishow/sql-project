const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    "testdb",
    "root",
    "localhost@1234",
    {
        host: "localhost",
        dialect: "mysql"
    }
);

module.exports = sequelize;