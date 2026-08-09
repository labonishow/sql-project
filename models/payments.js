const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const Payment = sequelize.define("Payments", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    amount: {
        type: DataTypes.FLOAT
    },

    paymentStatus: {
        type: DataTypes.STRING
    },

});

module.exports = Payment;