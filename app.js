const express = require("express");

const sequelize = require("./config/database");

// Load models and associations
require("./models");
const studentRoutes = require("./routes/studentRoutes")
const courseRoutes = require("./routes/courseRoutes");

const app = express();

app.use(express.json());


app.use("/api", courseRoutes);
app.use("/api", studentRoutes);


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