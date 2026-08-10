const express = require("express");

const sequelize = require("./config/database");

// Load models and associations
require("./models");

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();


// Middleware
app.use(express.json());


// Routes
app.use("/api", userRoutes);
app.use("/api", busRoutes);
app.use("/api", bookingRoutes);


// Database connection
sequelize.sync({ alter: true })
    .then(() => {

        console.log("Database connected");

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });

    })
    .catch((error) => {

        console.log("Database error:", error);

    });