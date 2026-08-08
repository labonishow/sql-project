const mysql = require("mysql2");
const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'localhost@1234',
    database:'testdb1'
})

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("connection has been created");
    const userQuery = `CREATE TABLE IF NOT EXISTS Users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(25),
    email VARCHAR(255)
    )`
    connection.execute(userQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log("Users Table is created");
    })
     
});



module.exports = connection;