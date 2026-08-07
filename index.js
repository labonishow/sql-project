const express = require("express");
const mysql = require('mysql2');
const app = express();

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
    const userQuery = `create table Users(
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
     
    const busQuery = `create table Buses(
    id INT AUTO_INCREMENT PRIMARY KEY,
    busNumber VARCHAR(50),
    totalSeats INT,
    availableSeats INT

    )`
    connection.execute(busQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log(" Bus Table is created");
    })
    
    const bookingQuery = `create table Bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seatNumber INT
    )`
    connection.execute(bookingQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log("Booking Table is created");
    })
     
    const paymentQuery = `create table Payments(
    id INT AUTO_INCREMENT PRIMARY KEY,
    amountPaid DECIMAL(10,2),
    paymentStatus VARCHAR(50)
    )`
    connection.execute(paymentQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log("Payment Table is created");
    })
})

app.get('/',(req,res)=>{
    res.send('Hello World');
})





app.listen(3000,(err)=>{
    console.log("Server is running");
})