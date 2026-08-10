const express = require("express");

const sequelize = require("./config/database");

// Load models and associations
require("./models");

const studentsRoutes = require("./routes/studentRoutes");

const app = express();


// Middleware
app.use(express.json());


// Routes
app.use("/api", studentsRoutes);


// Connect database and start server
sequelize
    .sync({ alter: true })
    .then(() => {

        console.log("Database connected successfully");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    })
    .catch((error) => {
        console.log("Database connection error:", error);
    });