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
















// const mysql = require("mysql2");

// const connection = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "localhost@1234",
//     database: "studentdb"
// });

// connection.connect((err) => {
//     if (err) {
//         console.log("Database connection failed:", err.message);
//         return;
//     }

//     console.log("Connection has been created");

//     const studentQuery = `
//         CREATE TABLE IF NOT EXISTS students (
//             id INT PRIMARY KEY AUTO_INCREMENT,
//             name VARCHAR(100) NOT NULL,
//             email VARCHAR(100) UNIQUE NOT NULL,
//             age INT
//         )
//     `;

//     connection.execute(studentQuery, (err) => {
//         if (err) {
//             console.log("Table creation failed:", err.message);
//             connection.end();
//             return;
//         }

//         console.log("Students table is created");
//     });
// });

// module.exports = connection;